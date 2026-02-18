import { RecommendedBusiness } from '../types';
import { ChevronLeft, TrendingUp, Clock, DollarSign } from 'lucide-react';
import { useState } from 'react';

interface RecommendationsDisplayProps {
  recommendations: RecommendedBusiness[];
  onBack: () => void;
}

export default function RecommendationsDisplay({
  recommendations,
  onBack
}: RecommendationsDisplayProps) {
  const [selectedBusiness, setSelectedBusiness] = useState<RecommendedBusiness | null>(null);

  if (selectedBusiness) {
    return (
      <div className="space-y-6">
        <button
          onClick={() => setSelectedBusiness(null)}
          className="flex items-center gap-2 text-emerald-600 hover:text-emerald-700 font-medium"
        >
          <ChevronLeft className="w-4 h-4" />
          Back to Recommendations
        </button>

        <div className="bg-gradient-to-br from-emerald-50 to-blue-50 rounded-xl p-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">{selectedBusiness.name}</h2>

          <p className="text-lg text-gray-700 mb-6">{selectedBusiness.description}</p>

          <div className="grid md:grid-cols-2 gap-8 mb-8">
            <div className="bg-white rounded-lg p-6">
              <h3 className="text-sm font-semibold text-gray-600 mb-4 flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-emerald-500" />
                Why Recommended
              </h3>
              <p className="text-gray-700">{selectedBusiness.whyRecommended}</p>
            </div>

            <div className="space-y-4">
              <div className="bg-white rounded-lg p-4">
                <p className="text-xs font-semibold text-gray-600 mb-1 flex items-center gap-2">
                  <DollarSign className="w-4 h-4 text-emerald-500" />
                  Estimated Investment
                </p>
                <p className="text-lg font-bold text-gray-900">{selectedBusiness.estimatedInvestment}</p>
              </div>

              <div className="bg-white rounded-lg p-4">
                <p className="text-xs font-semibold text-gray-600 mb-1 flex items-center gap-2">
                  <Clock className="w-4 h-4 text-emerald-500" />
                  Time to Profit
                </p>
                <p className="text-lg font-bold text-gray-900">{selectedBusiness.timeToProfit}</p>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-lg p-6">
              <h3 className="text-sm font-semibold text-gray-900 mb-4">Skills Required</h3>
              <div className="flex flex-wrap gap-2">
                {selectedBusiness.skillsRequired.map(skill => (
                  <span key={skill} className="px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-sm font-medium">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-lg p-6">
              <h3 className="text-sm font-semibold text-gray-900 mb-4">Growth Potential</h3>
              <div className="flex items-center gap-4">
                <div className={`px-4 py-2 rounded-lg font-semibold ${
                  selectedBusiness.growthPotential === 'high' ? 'bg-green-100 text-green-700' :
                  selectedBusiness.growthPotential === 'medium' ? 'bg-yellow-100 text-yellow-700' :
                  'bg-blue-100 text-blue-700'
                }`}>
                  {selectedBusiness.growthPotential.charAt(0).toUpperCase() + selectedBusiness.growthPotential.slice(1)}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-emerald-600 hover:text-emerald-700 font-medium"
      >
        <ChevronLeft className="w-4 h-4" />
        Back to Criteria
      </button>

      <div className="grid md:grid-cols-2 gap-6">
        {recommendations.map(business => (
          <button
            key={business.id}
            onClick={() => setSelectedBusiness(business)}
            className="text-left bg-white border-2 border-gray-200 rounded-lg p-6 hover:border-emerald-500 hover:shadow-lg transition-all"
          >
            <div className="flex items-start justify-between mb-3">
              <h3 className="text-lg font-bold text-gray-900">{business.name}</h3>
              <div className={`px-3 py-1 rounded-full text-xs font-semibold ${
                business.growthPotential === 'high' ? 'bg-green-100 text-green-700' :
                business.growthPotential === 'medium' ? 'bg-yellow-100 text-yellow-700' :
                'bg-blue-100 text-blue-700'
              }`}>
                {business.growthPotential}
              </div>
            </div>

            <p className="text-gray-600 text-sm mb-4 line-clamp-2">{business.description}</p>

            <div className="grid grid-cols-2 gap-4 mb-4">
              <div className="bg-emerald-50 rounded p-3">
                <p className="text-xs text-gray-600 font-medium">Investment</p>
                <p className="text-sm font-bold text-gray-900">{business.estimatedInvestment}</p>
              </div>
              <div className="bg-emerald-50 rounded p-3">
                <p className="text-xs text-gray-600 font-medium">Time to Profit</p>
                <p className="text-sm font-bold text-gray-900">{business.timeToProfit}</p>
              </div>
            </div>

            <p className="text-emerald-600 text-sm font-medium hover:text-emerald-700">View Details →</p>
          </button>
        ))}
      </div>
    </div>
  );
}
