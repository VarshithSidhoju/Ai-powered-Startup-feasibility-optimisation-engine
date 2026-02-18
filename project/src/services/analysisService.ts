import { VentureFormData, AnalysisResult } from "../types";
import { getMarketIntelligence } from "./marketIntelligenceService";
import { calculateFeasibility } from "./feasibilityEngine";

export async function analyzeVenture(
  formData: VentureFormData
): Promise<AnalysisResult> {

  try {

    /**
     ✅ STEP 1 — TRY TO GET MARKET INTELLIGENCE
     */
    const intel = await getMarketIntelligence(formData.category);

    /**
     ✅ STEP 2 — DEFAULT SCORE (Fallback Safety)
     */
    let ventureScore = 50; // baseline score

    if (intel) {
      ventureScore = calculateFeasibility(intel);
    }

    /**
     ✅ STEP 3 — DYNAMIC PROMPT
     * If intelligence exists → data-driven prompt
     * Else → LLM fallback
     */

    const prompt = intel
      ? `
You are a startup strategy expert.

Analyze the startup using REAL market intelligence.

==============================
BUSINESS DETAILS
==============================

Business Name: ${formData.businessName}
Category: ${formData.category}
Concept: ${formData.businessConcept}
Target Audience: ${formData.targetAudience}
Competitors: ${formData.competitors || "Not specified"}

==============================
MARKET INTELLIGENCE
==============================

Industry Sentiment Score: ${intel.sentimentScore}/100
Market Demand Score: ${intel.demandScore}/100
Competition Score: ${intel.competitionScore}/100
Risk Score: ${intel.riskScore}/100

${intel.strengths ? `Market Strengths: ${intel.strengths.join(", ")}` : ""}
${intel.painPoints ? `Customer Pain Points: ${intel.painPoints.join(", ")}` : ""}

IMPORTANT:
- DO NOT generate a venture score.
- Use the intelligence provided.

CRITICAL INSTRUCTION:

Return ONLY valid JSON.

Populate EVERY field with REAL insights.
DO NOT leave arrays empty.

Use this structure EXACTLY:

{
  "opportunities": ["Growing demand among urban users"],
  "risks": ["High competition from established players"],
  "swot": {
    "strengths": ["Strong market need"],
    "weaknesses": ["High initial costs"],
    "opportunities": ["Untapped niche segments"],
    "threats": ["Regulatory challenges"]
  },
  "competitiveLandscape": [
    {"name": "YOU", "position": {"x": 50, "y": 50}},
    {"name": "Competitor", "position": {"x": 70, "y": 40}}
  ],
  "recommendations": ["Focus on differentiation"]
}

Respond ONLY with JSON.
`
: `
You are a startup strategy expert.

Analyze the following startup idea.

Provide REAL insights.

CRITICAL INSTRUCTIONS:

- Return ONLY valid JSON.
- DO NOT write explanations.
- DO NOT use markdown.
- DO NOT leave arrays empty.
- Minimum 3 items per array.

USE THIS EXACT STRUCTURE:

{
  "opportunities": [
    "Example opportunity",
    "Example opportunity",
    "Example opportunity"
  ],
  "risks": [
    "Example risk",
    "Example risk",
    "Example risk"
  ],
  "swot": {
    "strengths": ["Example strength","Example strength","Example strength"],
    "weaknesses": ["Example weakness","Example weakness","Example weakness"],
    "opportunities": ["Example opportunity","Example opportunity","Example opportunity"],
    "threats": ["Example threat","Example threat","Example threat"]
  },
  "competitiveLandscape": [
    {"name": "YOU", "position": {"x": 50, "y": 50}},
    {"name": "Competitor A", "position": {"x": 70, "y": 40}},
    {"name": "Competitor B", "position": {"x": 30, "y": 60}}
  ],
  "recommendations": [
    "Example recommendation",
    "Example recommendation",
    "Example recommendation"
  ]
}

Startup Details:

Business Name: ${formData.businessName}
Category: ${formData.category}
Concept: ${formData.businessConcept}
Target Audience: ${formData.targetAudience}
Competitors: ${formData.competitors || "Not specified"}
`;

    /**
     ✅ STEP 4 — CALL YOUR BACKEND (SECURE)
     */
    const response = await fetch("http://localhost:5000/analyze", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        prompt,
        category: formData.category
    })
    });

    if (!response.ok) {
      throw new Error("Backend LLM call failed");
    }

    const data = await response.json();

    const analysisText = data?.content?.trim();

    if (!analysisText) {
      throw new Error("Empty response from LLM");
    }

    /**
     ✅ SAFE JSON EXTRACTION
     */
    const jsonMatch = analysisText.match(/\{[\s\S]*\}/);

    if (!jsonMatch) {
      throw new Error("Failed to parse JSON from LLM response");
    }

    const analysis = JSON.parse(jsonMatch[0]);

    /**
     ✅ FINAL OUTPUT
     */
     return {
      ventureScore,
      sentiment: intel
        ? {
            positive: intel.sentimentScore,
            neutral: Math.max(0, 100 - intel.sentimentScore - intel.riskScore),
            negative: intel.riskScore
          }
        : {
            positive: 50,
            neutral: 30,
            negative: 20
          },
    
      opportunities: analysis.opportunities || [],
      risks: analysis.risks || [],
      swot: analysis.swot || {
        strengths: [],
        weaknesses: [],
        opportunities: [],
        threats: []
      },
      competitiveLandscape: analysis.competitiveLandscape || [],
      recommendations: analysis.recommendations || [],
    
      formData,
      createdAt: new Date().toISOString()
    };
    

  } catch (error) {

    console.error("Analysis error:", error);

    if (error instanceof Error) {
      throw error;
    }

    throw new Error("Failed to analyze venture.");
  }
}
