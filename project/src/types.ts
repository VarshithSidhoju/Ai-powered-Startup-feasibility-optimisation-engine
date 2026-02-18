export interface VentureFormData {
  category: string;
  businessName: string;
  businessConcept: string;
  targetAudience: string;
  competitors: string;
}

export interface SentimentData {
  positive: number;
  neutral: number;
  negative: number;
}

export interface AnalysisResult {
  id?: string;
  ventureScore: number;
  sentiment: SentimentData;
  opportunities: string[];
  risks: string[];
  swot: {
    strengths: string[];
    weaknesses: string[];
    opportunities: string[];
    threats: string[];
  };
  competitiveLandscape: {
    name: string;
    position: { x: number; y: number };
  }[];
  recommendations: string[];
  formData: VentureFormData;
  createdAt?: string;
}

export interface RecommendationCriteria {
  budget: string;
  domains: string[];
  hasLand: boolean;
  hasExperience: string;
  timeCommitment: string;
  skillSet: string[];
  location: string;
}

export interface RecommendedBusiness {
  id: string;
  name: string;
  description: string;
  whyRecommended: string;
  estimatedInvestment: string;
  skillsRequired: string[];
  growthPotential: string;
  timeToProfit: string;
}
