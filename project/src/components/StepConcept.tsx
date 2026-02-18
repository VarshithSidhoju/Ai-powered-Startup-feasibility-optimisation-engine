import { VentureFormData } from '../types';

interface StepConceptProps {
  formData: VentureFormData;
  updateFormData: (data: Partial<VentureFormData>) => void;
  onNext: () => void;
  onBack: () => void;
}

export default function StepConcept({ formData, updateFormData, onNext, onBack }: StepConceptProps) {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.businessConcept && formData.businessConcept.length >= 10) {
      onNext();
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Detailed Business Concept
        </label>
        <textarea
          value={formData.businessConcept}
          onChange={(e) => updateFormData({ businessConcept: e.target.value })}
          placeholder="Describe your business idea in detail. What problem does it solve? How does it work? What makes it unique?"
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent min-h-[200px] resize-y"
          required
        />
        <p className="text-sm text-gray-500 mt-2">
          {formData.businessConcept.length} characters (minimum 10 required)
        </p>
      </div>

      <div className="flex justify-between">
        <button
          type="button"
          onClick={onBack}
          className="px-6 py-3 text-gray-700 hover:text-gray-900 transition-colors font-medium flex items-center gap-2"
        >
          <span>←</span> Back
        </button>
        <button
          type="submit"
          disabled={formData.businessConcept.length < 10}
          className="px-8 py-3 bg-emerald-500 text-white rounded-lg hover:bg-emerald-600 transition-colors font-medium disabled:bg-gray-300 disabled:cursor-not-allowed"
        >
          Next
        </button>
      </div>
    </form>
  );
}
