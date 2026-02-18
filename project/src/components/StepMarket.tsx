import { Sparkles } from 'lucide-react';
import { VentureFormData } from '../types';

interface StepMarketProps {
  formData: VentureFormData;
  updateFormData: (data: Partial<VentureFormData>) => void;
  onSubmit: () => void;
  onBack: () => void;
  isAnalyzing: boolean;
}

export default function StepMarket({ formData, updateFormData, onSubmit, onBack, isAnalyzing }: StepMarketProps) {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.targetAudience) {
      onSubmit();
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Target Audience
        </label>
        <input
          type="text"
          value={formData.targetAudience}
          onChange={(e) => updateFormData({ targetAudience: e.target.value })}
          placeholder="e.g., Eco-conscious millennials in urban areas"
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Key Competitors (Optional)
        </label>
        <input
          type="text"
          value={formData.competitors}
          onChange={(e) => updateFormData({ competitors: e.target.value })}
          placeholder="e.g., FreshDirect, Imperfect Foods"
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
        />
        <p className="text-sm text-gray-500 mt-2">
          Separate multiple competitors with commas
        </p>
      </div>

      <div className="flex justify-between">
        <button
          type="button"
          onClick={onBack}
          disabled={isAnalyzing}
          className="px-6 py-3 text-gray-700 hover:text-gray-900 transition-colors font-medium flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <span>←</span> Back
        </button>
        <button
          type="submit"
          disabled={isAnalyzing}
          className="px-8 py-3 bg-emerald-500 text-white rounded-lg hover:bg-emerald-600 transition-colors font-medium flex items-center gap-2 disabled:bg-emerald-400 disabled:cursor-not-allowed"
        >
          {isAnalyzing ? (
            <>
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
              Analyzing...
            </>
          ) : (
            <>
              Analyze My Venture <Sparkles className="w-5 h-5" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
