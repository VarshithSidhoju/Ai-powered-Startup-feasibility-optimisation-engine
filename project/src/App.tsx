import { useState } from 'react';
import { Eye, Lightbulb } from 'lucide-react';
import StepBasics from './components/StepBasics';
import StepConcept from './components/StepConcept';
import StepMarket from './components/StepMarket';
import ResultsDashboard from './components/ResultsDashboard';
import BusinessRecommender from './components/BusinessRecommender';
import { VentureFormData, AnalysisResult } from './types';
import { analyzeVenture } from './services/analysisService';
import { saveAnalysis } from './services/databaseService';

type Page = 'home' | 'analyze' | 'recommend';
type Step = 'basics' | 'concept' | 'market' | 'results';

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [currentStep, setCurrentStep] = useState<Step>('basics');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [formData, setFormData] = useState<VentureFormData>({
    category: '',
    businessName: '',
    businessConcept: '',
    targetAudience: '',
    competitors: ''
  });
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);

  const updateFormData = (data: Partial<VentureFormData>) => {
    setFormData(prev => ({ ...prev, ...data }));
  };

  const handleAnalyze = async () => {
    setIsAnalyzing(true);
    setError(null);

    try {
      const result = await analyzeVenture(formData);
      await saveAnalysis(result);
      setAnalysisResult(result);
      setCurrentStep('results');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred during analysis');
      console.error('Analysis error:', err);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleNewAnalysis = () => {
    setFormData({
      category: '',
      businessName: '',
      businessConcept: '',
      targetAudience: '',
      competitors: ''
    });
    setAnalysisResult(null);
    setError(null);
    setCurrentStep('basics');
    setCurrentPage('analyze');
  };

  const handleBackToHome = () => {
    setCurrentPage('home');
    setCurrentStep('basics');
    setError(null);
  };

  const getStepNumber = () => {
    switch (currentStep) {
      case 'basics': return 1;
      case 'concept': return 2;
      case 'market': return 3;
      default: return 3;
    }
  };

  const getProgress = () => {
    switch (currentStep) {
      case 'basics': return 33;
      case 'concept': return 67;
      case 'market': return 100;
      default: return 100;
    }
  };

  if (currentPage === 'recommend') {
    return <BusinessRecommender onBack={handleBackToHome} />;
  }

  if (currentPage === 'home') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-blue-50">
        <div className="max-w-6xl mx-auto px-4 py-12">
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold text-gray-900 mb-4">VentureLens</h1>
            <p className="text-2xl text-gray-600">AI-Powered Business Tools for Entrepreneurs</p>
            <p className="text-gray-500 mt-2">Analyze your ideas or discover new opportunities</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <button
              onClick={() => setCurrentPage('analyze')}
              className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all p-8 text-left hover:border-emerald-500 border-2 border-transparent"
            >
              <div className="w-14 h-14 bg-emerald-500 rounded-lg flex items-center justify-center shadow-lg mb-4">
                <Eye className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-3">Analyze Your Venture</h2>
              <p className="text-gray-600 mb-4">
                Get comprehensive AI-powered analysis of your business idea with competitive insights, market sentiment, and actionable recommendations.
              </p>
              <span className="text-emerald-600 font-semibold hover:text-emerald-700">Start Analysis →</span>
            </button>

            <button
              onClick={() => setCurrentPage('recommend')}
              className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all p-8 text-left hover:border-emerald-500 border-2 border-transparent"
            >
              <div className="w-14 h-14 bg-emerald-500 rounded-lg flex items-center justify-center shadow-lg mb-4">
                <Lightbulb className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-3">Recommend a Business</h2>
              <p className="text-gray-600 mb-4">
                Tell us about your budget, skills, and preferences, and we'll recommend business opportunities tailored just for you.
              </p>
              <span className="text-emerald-600 font-semibold hover:text-emerald-700">Get Recommendations →</span>
            </button>
          </div>

          <div className="text-center text-sm text-gray-500 mt-16">
            <p>Powered by AI-driven market analysis and competitive intelligence</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-blue-50">
      <div className="max-w-4xl mx-auto px-4 py-12">
        <button
          onClick={handleBackToHome}
          className="mb-8 text-emerald-600 hover:text-emerald-700 font-medium"
        >
          ← Back to Home
        </button>

        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-14 h-14 bg-emerald-500 rounded-lg flex items-center justify-center shadow-lg">
              <Eye className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-4xl font-bold text-gray-900">VentureLens</h1>
          </div>
          <p className="text-xl text-gray-600">Transform Your Startup Ideas into Insights</p>
          <p className="text-gray-500 mt-2">
            Get AI-powered analysis of your venture with competitive insights, market sentiment, and actionable recommendations.
          </p>
        </div>

        {currentStep === 'results' && analysisResult ? (
          <ResultsDashboard result={analysisResult} onNewAnalysis={handleNewAnalysis} />
        ) : (
          <>
            <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
              <div className="mb-8">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700">
                    Step {getStepNumber()} of 3
                  </span>
                  <span className="text-sm font-medium text-emerald-600">
                    {getProgress()}% Complete
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-emerald-500 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${getProgress()}%` }}
                  ></div>
                </div>
              </div>

              {error && (
                <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
                  <p className="text-red-700 text-sm">{error}</p>
                </div>
              )}

              <div className="mb-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-2">
                  {currentStep === 'basics' && 'The Basics'}
                  {currentStep === 'concept' && 'The Concept'}
                  {currentStep === 'market' && 'The Market'}
                </h2>
                <p className="text-gray-600">
                  {currentStep === 'basics' && 'Let\'s start with the fundamentals of your business'}
                  {currentStep === 'concept' && 'Tell us more about your business idea'}
                  {currentStep === 'market' && 'Who are your customers and competitors?'}
                </p>
              </div>

              {currentStep === 'basics' && (
                <StepBasics
                  formData={formData}
                  updateFormData={updateFormData}
                  onNext={() => setCurrentStep('concept')}
                />
              )}

              {currentStep === 'concept' && (
                <StepConcept
                  formData={formData}
                  updateFormData={updateFormData}
                  onNext={() => setCurrentStep('market')}
                  onBack={() => setCurrentStep('basics')}
                />
              )}

              {currentStep === 'market' && (
                <StepMarket
                  formData={formData}
                  updateFormData={updateFormData}
                  onSubmit={handleAnalyze}
                  onBack={() => setCurrentStep('concept')}
                  isAnalyzing={isAnalyzing}
                />
              )}
            </div>

            <div className="text-center text-sm text-gray-500">
              <p>Powered by AI-driven market analysis and competitive intelligence</p>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default App;
