import { Eye, AlertTriangle, Lightbulb, Shield, TrendingUp, Target } from 'lucide-react';
import { AnalysisResult } from '../types';

interface ResultsDashboardProps {
  result: AnalysisResult;
  onNewAnalysis: () => void;
}

export default function ResultsDashboard({ result, onNewAnalysis }: ResultsDashboardProps) {
  const { ventureScore, sentiment, opportunities, risks, swot, competitiveLandscape } = result;

  const getScoreLabel = (score: number) => {
    if (score >= 80) return 'Excellent';
    if (score >= 60) return 'Good';
    if (score >= 40) return 'Fair';
    return 'Needs Work';
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-emerald-600';
    if (score >= 60) return 'text-blue-600';
    if (score >= 40) return 'text-yellow-600';
    return 'text-red-600';
  };

  const totalSentiment = sentiment.positive + sentiment.neutral + sentiment.negative;
  const positivePercent = (sentiment.positive / totalSentiment) * 100;
  const neutralPercent = (sentiment.neutral / totalSentiment) * 100;
  const negativePercent = (sentiment.negative / totalSentiment) * 100;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="bg-white rounded-lg shadow-sm p-8 mb-8">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-emerald-500 rounded-lg flex items-center justify-center">
                <Eye className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">VentureLens</h1>
                <p className="text-gray-600">AI-Powered Startup Analysis</p>
              </div>
            </div>
            <button
              onClick={onNewAnalysis}
              className="px-6 py-2 bg-emerald-500 text-white rounded-lg hover:bg-emerald-600 transition-colors"
            >
              New Analysis
            </button>
          </div>

          <div className="border-t pt-6">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Analysis Complete</h2>
            <p className="text-gray-600">Here's your comprehensive venture analysis</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-sm p-8">
            <h3 className="text-xl font-semibold text-gray-900 mb-6">Venture Score</h3>
            <div className="flex items-center justify-center">
              <div className="relative">
                <svg className="w-48 h-48 transform -rotate-90">
                  <circle
                    cx="96"
                    cy="96"
                    r="88"
                    stroke="#e5e7eb"
                    strokeWidth="16"
                    fill="none"
                  />
                  <circle
                    cx="96"
                    cy="96"
                    r="88"
                    stroke="#10b981"
                    strokeWidth="16"
                    fill="none"
                    strokeDasharray={`${(ventureScore / 100) * 552.92} 552.92`}
                    strokeLinecap="round"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <div className={`text-5xl font-bold ${getScoreColor(ventureScore)}`}>
                    {ventureScore}
                  </div>
                  <div className="text-gray-600 text-sm mt-1">{getScoreLabel(ventureScore)}</div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-8">
            <h3 className="text-xl font-semibold text-gray-900 mb-6">Market Sentiment</h3>
            <div className="flex items-center justify-center mb-6">
              <div className="relative w-48 h-48">
                <svg className="w-full h-full transform -rotate-90">
                  <circle
                    cx="96"
                    cy="96"
                    r="88"
                    stroke="#10b981"
                    strokeWidth="24"
                    fill="none"
                    strokeDasharray={`${(positivePercent / 100) * 552.92} 552.92`}
                    strokeLinecap="round"
                  />
                  <circle
                    cx="96"
                    cy="96"
                    r="88"
                    stroke="#6b7280"
                    strokeWidth="24"
                    fill="none"
                    strokeDasharray={`${(neutralPercent / 100) * 552.92} 552.92`}
                    strokeDashoffset={`-${(positivePercent / 100) * 552.92}`}
                    strokeLinecap="round"
                  />
                  <circle
                    cx="96"
                    cy="96"
                    r="88"
                    stroke="#ef4444"
                    strokeWidth="24"
                    fill="none"
                    strokeDasharray={`${(negativePercent / 100) * 552.92} 552.92`}
                    strokeDashoffset={`-${((positivePercent + neutralPercent) / 100) * 552.92}`}
                    strokeLinecap="round"
                  />
                </svg>
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-emerald-500 rounded"></div>
                <span className="text-sm text-gray-700">Positive</span>
                <span className="ml-auto font-medium">{positivePercent.toFixed(0)}%</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-gray-500 rounded"></div>
                <span className="text-sm text-gray-700">Neutral</span>
                <span className="ml-auto font-medium">{neutralPercent.toFixed(0)}%</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-red-500 rounded"></div>
                <span className="text-sm text-gray-700">Negative</span>
                <span className="ml-auto font-medium">{negativePercent.toFixed(0)}%</span>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-8 mb-8">
          <h3 className="text-xl font-semibold text-gray-900 mb-6">Competitive Landscape</h3>
          <div className="relative h-96 border-2 border-gray-200 rounded-lg overflow-hidden">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center text-gray-400 text-sm">
                <div className="absolute top-2 left-1/2 -translate-x-1/2 text-xs">
                  Market Saturation →
                </div>
                <div className="absolute left-2 top-1/2 -translate-y-1/2 -rotate-90 text-xs whitespace-nowrap">
                  ← Tech Level
                </div>
              </div>
            </div>
            {competitiveLandscape.map((comp, idx) => (
              <div
                key={idx}
                className={`absolute w-16 h-16 rounded-full flex items-center justify-center text-xs font-medium ${
                  comp.name === 'YOU'
                    ? 'bg-emerald-500 text-white'
                    : 'bg-gray-400 text-white'
                }`}
                style={{
                  left: `${comp.position.x}%`,
                  top: `${comp.position.y}%`,
                  transform: 'translate(-50%, -50%)'
                }}
              >
                {comp.name}
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-sm p-8">
            <div className="flex items-center gap-2 mb-4">
              <Lightbulb className="w-6 h-6 text-emerald-600" />
              <h3 className="text-xl font-semibold text-gray-900">Key Opportunities</h3>
            </div>
            <div className="space-y-3">
              {opportunities.map((opp, idx) => (
                <div
                  key={idx}
                  className="px-4 py-2 bg-emerald-50 text-emerald-700 rounded-lg border border-emerald-200"
                >
                  {opp}
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-8">
            <div className="flex items-center gap-2 mb-4">
              <AlertTriangle className="w-6 h-6 text-red-600" />
              <h3 className="text-xl font-semibold text-gray-900">Potential Risks</h3>
            </div>
            <div className="space-y-3">
              {risks.map((risk, idx) => (
                <div
                  key={idx}
                  className="px-4 py-2 bg-red-50 text-red-700 rounded-lg border border-red-200"
                >
                  {risk}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-8">
          <h3 className="text-xl font-semibold text-gray-900 mb-6">SWOT Analysis</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-emerald-50 rounded-lg p-6 border border-emerald-200">
              <div className="flex items-center gap-2 mb-4">
                <Shield className="w-5 h-5 text-emerald-600" />
                <h4 className="font-semibold text-emerald-900">Strengths</h4>
              </div>
              <ul className="space-y-2">
                {swot.strengths.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-emerald-800 text-sm">
                    <span className="text-emerald-600 mt-0.5">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-red-50 rounded-lg p-6 border border-red-200">
              <div className="flex items-center gap-2 mb-4">
                <AlertTriangle className="w-5 h-5 text-red-600" />
                <h4 className="font-semibold text-red-900">Weaknesses</h4>
              </div>
              <ul className="space-y-2">
                {swot.weaknesses.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-red-800 text-sm">
                    <span className="text-red-600 mt-0.5">✗</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-blue-50 rounded-lg p-6 border border-blue-200">
              <div className="flex items-center gap-2 mb-4">
                <Target className="w-5 h-5 text-blue-600" />
                <h4 className="font-semibold text-blue-900">Opportunities</h4>
              </div>
              <ul className="space-y-2">
                {swot.opportunities.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-blue-800 text-sm">
                    <span className="text-blue-600 mt-0.5">→</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-orange-50 rounded-lg p-6 border border-orange-200">
              <div className="flex items-center gap-2 mb-4">
                <TrendingUp className="w-5 h-5 text-orange-600" />
                <h4 className="font-semibold text-orange-900">Threats</h4>
              </div>
              <ul className="space-y-2">
                {swot.threats.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-orange-800 text-sm">
                    <span className="text-orange-600 mt-0.5">!</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
