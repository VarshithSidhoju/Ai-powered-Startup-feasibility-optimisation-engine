import { useState } from 'react';
import { Lightbulb } from 'lucide-react';
import { RecommendationCriteria, RecommendedBusiness } from '../types';
import RecommendationCriteriaForm from './RecommendationCriteria';
import RecommendationsDisplay from './RecommendationsDisplay';
import { getBusinessRecommendations } from '../services/recommendationService';

interface BusinessRecommenderProps {
  onBack: () => void;
}

export default function BusinessRecommender({ onBack }: BusinessRecommenderProps) {
  const [stage, setStage] = useState<'form' | 'results'>('form');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [recommendations, setRecommendations] = useState<RecommendedBusiness[]>([]);
  const [criteria, setCriteria] = useState<RecommendationCriteria>({
    budget: '',
    domains: [],
    hasLand: false,
    hasExperience: '',
    timeCommitment: '',
    skillSet: [],
    location: ''
  });

  const updateCriteria = (data: Partial<RecommendationCriteria>) => {
    setCriteria(prev => ({ ...prev, ...data }));
  };

  const handleGetRecommendations = async () => {
    setIsLoading(true);
    setError(null);

    try {
      const results = await getBusinessRecommendations(criteria);
      setRecommendations(results);
      setStage('results');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
      console.error('Recommendation error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setStage('form');
    setCriteria({
      budget: '',
      domains: [],
      hasLand: false,
      hasExperience: '',
      timeCommitment: '',
      skillSet: [],
      location: ''
    });
    setRecommendations([]);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-blue-50">
      <div className="max-w-4xl mx-auto px-4 py-12">
        <button
          onClick={onBack}
          className="mb-8 text-emerald-600 hover:text-emerald-700 font-medium"
        >
          ← Back to Home
        </button>

        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-14 h-14 bg-emerald-500 rounded-lg flex items-center justify-center shadow-lg">
              <Lightbulb className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-4xl font-bold text-gray-900">Business Recommender</h1>
          </div>
          <p className="text-xl text-gray-600">Discover business opportunities tailored to you</p>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-8">
          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-red-700">{error}</p>
            </div>
          )}

          {stage === 'form' ? (
            <>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Find Your Perfect Business</h2>
              <p className="text-gray-600 mb-8">Answer a few questions to get personalized business recommendations</p>
              <RecommendationCriteriaForm
                criteria={criteria}
                updateCriteria={updateCriteria}
                onSubmit={handleGetRecommendations}
                isLoading={isLoading}
              />
            </>
          ) : (
            <>
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">Your Recommended Businesses</h2>
                  <p className="text-gray-600 mt-2">Found {recommendations.length} opportunities for you</p>
                </div>
                <button
                  onClick={handleReset}
                  className="px-6 py-2 border-2 border-emerald-500 text-emerald-600 font-semibold rounded-lg hover:bg-emerald-50 transition-all"
                >
                  New Search
                </button>
              </div>
              <RecommendationsDisplay
                recommendations={recommendations}
                onBack={handleReset}
              />
            </>
          )}
        </div>

        <div className="text-center text-sm text-gray-500 mt-8">
          <p>Powered by AI-driven business recommendations</p>
        </div>
      </div>
    </div>
  );
}
