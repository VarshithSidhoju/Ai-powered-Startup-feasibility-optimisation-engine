import { VentureFormData } from '../types';

interface StepBasicsProps {
  formData: VentureFormData;
  updateFormData: (data: Partial<VentureFormData>) => void;
  onNext: () => void;
}

const categories = [
  'Food & Beverage',
  'Technology',
  'Healthcare',
  'E-commerce',
  'Education',
  'Finance',
  'Entertainment',
  'Other'
];

export default function StepBasics({ formData, updateFormData, onNext }: StepBasicsProps) {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.category && formData.businessName) {
      onNext();
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Business Category
        </label>
        <select
          value={formData.category}
          onChange={(e) => updateFormData({ category: e.target.value })}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
          required
        >
          <option value="">Select a category</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Business Name
        </label>
        <input
          type="text"
          value={formData.businessName}
          onChange={(e) => updateFormData({ businessName: e.target.value })}
          placeholder="e.g., FreshBox Organics"
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
          required
        />
      </div>

      <div className="flex justify-end">
        <button
          type="submit"
          className="px-8 py-3 bg-emerald-500 text-white rounded-lg hover:bg-emerald-600 transition-colors font-medium"
        >
          Next
        </button>
      </div>
    </form>
  );
}
