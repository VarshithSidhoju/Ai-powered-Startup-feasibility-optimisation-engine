import { RecommendationCriteria } from '../types';
import { ChevronRight } from 'lucide-react';

interface RecommendationCriteriaProps {
  criteria: RecommendationCriteria;
  updateCriteria: (data: Partial<RecommendationCriteria>) => void;
  onSubmit: () => void;
  isLoading: boolean;
}

export default function RecommendationCriteriaForm({
  criteria,
  updateCriteria,
  onSubmit,
  isLoading
}: RecommendationCriteriaProps) {
  const budgetOptions = ['Under $1,000', '$1,000 - $5,000', '$5,000 - $25,000', '$25,000 - $100,000', '$100,000+'];
  const domainOptions = ['Technology', 'Agriculture', 'Retail', 'Services', 'Health', 'Education', 'Food & Beverage', 'Real Estate', 'Manufacturing', 'Entertainment'];
  const experienceOptions = ['Beginner', 'Some Experience', 'Experienced', 'Expert'];
  const timeCommitmentOptions = ['Part-time (< 20 hrs/week)', 'Full-time (40 hrs/week)', 'Flexible'];
  const skillOptions = ['Technical', 'Sales & Marketing', 'Management', 'Finance', 'Creative', 'Operations', 'Customer Service'];

  const toggleDomain = (domain: string) => {
    const newDomains = criteria.domains.includes(domain)
      ? criteria.domains.filter(d => d !== domain)
      : [...criteria.domains, domain];
    updateCriteria({ domains: newDomains });
  };

  const toggleSkill = (skill: string) => {
    const newSkills = criteria.skillSet.includes(skill)
      ? criteria.skillSet.filter(s => s !== skill)
      : [...criteria.skillSet, skill];
    updateCriteria({ skillSet: newSkills });
  };

  const isFormValid = criteria.budget && criteria.domains.length > 0 && criteria.hasExperience && criteria.timeCommitment;

  return (
    <div className="space-y-8">
      <div>
        <label className="block text-sm font-semibold text-gray-900 mb-4">What's your budget?</label>
        <div className="grid grid-cols-1 gap-2">
          {budgetOptions.map(option => (
            <label key={option} className="flex items-center p-3 border-2 rounded-lg cursor-pointer transition-all" style={{
              borderColor: criteria.budget === option ? '#10b981' : '#e5e7eb',
              backgroundColor: criteria.budget === option ? '#ecfdf5' : 'white'
            }}>
              <input
                type="radio"
                checked={criteria.budget === option}
                onChange={() => updateCriteria({ budget: option })}
                className="w-4 h-4"
              />
              <span className="ml-3 text-gray-700">{option}</span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-sm font-semibold text-gray-900 mb-4">Which domains interest you?</label>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
          {domainOptions.map(domain => (
            <button
              key={domain}
              onClick={() => toggleDomain(domain)}
              className={`p-3 rounded-lg border-2 transition-all text-sm font-medium ${
                criteria.domains.includes(domain)
                  ? 'border-emerald-500 bg-emerald-50 text-emerald-900'
                  : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300'
              }`}
            >
              {domain}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="flex items-center p-3 border-2 rounded-lg cursor-pointer transition-all" style={{
          borderColor: criteria.hasLand ? '#10b981' : '#e5e7eb',
          backgroundColor: criteria.hasLand ? '#ecfdf5' : 'white'
        }}>
          <input
            type="checkbox"
            checked={criteria.hasLand}
            onChange={(e) => updateCriteria({ hasLand: e.target.checked })}
            className="w-4 h-4"
          />
          <span className="ml-3 text-gray-700 font-medium">Do you have land available?</span>
        </label>
      </div>

      <div>
        <label className="block text-sm font-semibold text-gray-900 mb-4">What's your business experience level?</label>
        <div className="grid grid-cols-1 gap-2">
          {experienceOptions.map(option => (
            <label key={option} className="flex items-center p-3 border-2 rounded-lg cursor-pointer transition-all" style={{
              borderColor: criteria.hasExperience === option ? '#10b981' : '#e5e7eb',
              backgroundColor: criteria.hasExperience === option ? '#ecfdf5' : 'white'
            }}>
              <input
                type="radio"
                checked={criteria.hasExperience === option}
                onChange={() => updateCriteria({ hasExperience: option })}
                className="w-4 h-4"
              />
              <span className="ml-3 text-gray-700">{option}</span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-sm font-semibold text-gray-900 mb-4">How much time can you commit?</label>
        <div className="grid grid-cols-1 gap-2">
          {timeCommitmentOptions.map(option => (
            <label key={option} className="flex items-center p-3 border-2 rounded-lg cursor-pointer transition-all" style={{
              borderColor: criteria.timeCommitment === option ? '#10b981' : '#e5e7eb',
              backgroundColor: criteria.timeCommitment === option ? '#ecfdf5' : 'white'
            }}>
              <input
                type="radio"
                checked={criteria.timeCommitment === option}
                onChange={() => updateCriteria({ timeCommitment: option })}
                className="w-4 h-4"
              />
              <span className="ml-3 text-gray-700">{option}</span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-sm font-semibold text-gray-900 mb-4">What skills do you have?</label>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
          {skillOptions.map(skill => (
            <button
              key={skill}
              onClick={() => toggleSkill(skill)}
              className={`p-3 rounded-lg border-2 transition-all text-sm font-medium ${
                criteria.skillSet.includes(skill)
                  ? 'border-emerald-500 bg-emerald-50 text-emerald-900'
                  : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300'
              }`}
            >
              {skill}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-sm font-semibold text-gray-900 mb-4">Your location</label>
        <input
          type="text"
          value={criteria.location}
          onChange={(e) => updateCriteria({ location: e.target.value })}
          placeholder="City, Country"
          className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-emerald-500"
        />
      </div>

      <button
        onClick={onSubmit}
        disabled={!isFormValid || isLoading}
        className="w-full py-3 bg-emerald-500 text-white font-semibold rounded-lg hover:bg-emerald-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2"
      >
        {isLoading ? 'Generating Recommendations...' : 'Get Recommendations'}
        {!isLoading && <ChevronRight className="w-5 h-5" />}
      </button>
    </div>
  );
}
