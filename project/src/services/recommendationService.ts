import { RecommendationCriteria, RecommendedBusiness } from '../types';

const GROQ_API_KEY = import.meta.env.VITE_GROQ_API_KEY;

export async function getBusinessRecommendations(
  criteria: RecommendationCriteria
): Promise<RecommendedBusiness[]> {
  // Validate API key before making the request
  if (!GROQ_API_KEY || GROQ_API_KEY.trim() === '') {
    throw new Error('Groq API key is missing. Please set VITE_GROQ_API_KEY in your .env file. See .env.example for details.');
  }

  const prompt = `You are a business recommendation expert. Based on the following criteria, recommend 5-7 business ideas:

Budget: ${criteria.budget}
Interested Domains: ${criteria.domains.join(', ')}
Has Land Available: ${criteria.hasLand ? 'Yes' : 'No'}
Business Experience Level: ${criteria.hasExperience}
Time Commitment: ${criteria.timeCommitment}
Skill Set: ${criteria.skillSet.join(', ')}
Location: ${criteria.location}

For each recommendation, provide the response in this exact JSON format:
[
  {
    "id": "<unique_id>",
    "name": "<business_name>",
    "description": "<2-3 sentence description of what this business does>",
    "whyRecommended": "<specific reason why this matches the criteria>",
    "estimatedInvestment": "<investment range in USD>",
    "skillsRequired": [<array of 3-4 required skills>],
    "growthPotential": "<low/medium/high>",
    "timeToProfit": "<estimated timeframe>"
  }
]

Ensure recommendations are practical, aligned with the criteria, and diverse in types. Respond ONLY with valid JSON array.`;

  try {
    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${GROQ_API_KEY}`
      },
      body: JSON.stringify({
        model: 'llama-3.1-8b-instant',
        messages: [
          {
            role: 'system',
            content: 'You are a business recommendation expert. You suggest practical business ideas based on available resources, skills, and interests. Always respond with valid JSON array only.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        temperature: 0.8,
        max_tokens: 2000
      })
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      
      // Handle specific error cases
      if (response.status === 401 || response.status === 403) {
        throw new Error('Invalid Groq API key. Please check your VITE_GROQ_API_KEY in your .env file.');
      }
      
      if (response.status === 429) {
        throw new Error('Groq API rate limit exceeded. Please try again later.');
      }
      
      throw new Error(`Groq API error (${response.status}): ${errorData.error?.message || response.statusText}`);
    }

    const data = await response.json();
    
    if (!data.choices || !data.choices[0] || !data.choices[0].message) {
      throw new Error('Invalid response format from Groq API');
    }
    
    const recommendationsText = data.choices[0].message.content.trim();

    const jsonMatch = recommendationsText.match(/\[[\s\S]*\]/);
    if (!jsonMatch) {
      throw new Error('Failed to parse JSON from AI response');
    }

    const recommendations = JSON.parse(jsonMatch[0]);
    return recommendations;
  } catch (error) {
    console.error('Recommendation error:', error);
    
    // Re-throw if it's already a user-friendly error
    if (error instanceof Error && error.message.includes('API key')) {
      throw error;
    }
    
    // Provide a more helpful error message
    if (error instanceof Error) {
      throw error;
    }
    
    throw new Error('Failed to get recommendations. Please check your API key and try again.');
  }
}
