import { AnimatePresence, motion } from 'framer-motion';
import {
    ArrowRight,
    Brain,
    CheckCircle,
    ChevronLeft,
    ChevronRight,
    Heart,
    MapPin,
    Palette,
    Sparkles,
    User
} from 'lucide-react';
import { useState } from 'react';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
import AIAssistant from '../components/AIAssistant';
import FaceShapeSelector from '../components/FaceShapeSelector';
import PiercingZoneSelector from '../components/PiercingZoneSelector';
import SkinConcernTags from '../components/SkinConcernTags';
import SkinTonePicker from '../components/SkinTonePicker';
import SkinTypeSelector from '../components/SkinTypeSelector';
import { useAuth } from '../utils/AuthContext';
import { quizAPI } from '../utils/api';

// Translation object for internationalization
const translations = {
  quiz: {
    title: 'Enhanced Skin Quiz',
    subtitle: 'Complete this comprehensive assessment for personalized recommendations',
    loading: 'Analyzing...',
    step: 'Step',
    of: 'of',
    previous: 'Previous',
    next: 'Next',
    getResults: 'Get Results',
    skipToDashboard: 'Skip quiz and go to dashboard'
  },
  steps: {
    skinType: {
      title: 'Skin Type',
      description: 'What type of skin do you have?'
    },
    concerns: {
      title: 'Skin Concerns',
      description: 'What are your main skin concerns?'
    },
    skinTone: {
      title: 'Skin Tone & Undertone',
      description: 'What is your skin tone and undertone?'
    },
    faceShape: {
      title: 'Face Shape',
      description: 'What is your face shape?'
    },
    piercings: {
      title: 'Piercing Zones',
      description: 'Do you have any piercings?'
    }
  },
  results: {
    title: 'Your Complete Profile',
    subtitle: "Based on your comprehensive assessment, here's your personalized analysis",
    profileSummary: 'Your Profile Summary',
    aiRecommendations: 'AI Recommendations',
    personalizedRoutine: 'Your Personalized Routine',
    viewRecommendations: 'View Full Recommendations',
    retakeQuiz: 'Retake Quiz',
    skinType: 'Skin Type:',
    skinTone: 'Skin Tone:',
    undertone: 'Undertone:',
    faceShape: 'Face Shape:',
    concerns: 'Concerns:',
    piercings: 'Piercings:'
  },
  messages: {
    quizCompleted: 'Quiz completed! Here are your personalized recommendations.',
    quizFailed: 'Failed to submit quiz. Please try again.'
  }
};

const EnhancedSkinQuiz = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [quizData, setQuizData] = useState({
    skinType: '',
    concerns: [],
    skinTone: '',
    undertone: '',
    faceShape: '',
    piercings: [],
    budget: 'mid-range'
  });
  const [isLoading, setIsLoading] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [results, setResults] = useState({ recommendations: [], routine: [] });
  const [isAIOpen, setIsAIOpen] = useState(false);
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  // Currency formatting: convert USD to INR (approximate rate)
  const USD_TO_INR = 83; // Adjust as needed or wire to live FX
  const formatINR = (usdValue) => {
    const price = typeof usdValue === 'number' ? usdValue : parseFloat(usdValue || 0);
    const inr = price * USD_TO_INR;
    try {
      return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(inr);
    } catch (_) {
      return `₹${Math.round(inr).toLocaleString('en-IN')}`;
    }
  };

  const steps = [
    {
      id: 1,
      title: translations.steps.skinType.title,
      description: translations.steps.skinType.description,
      icon: User,
      component: 'skinType'
    },
    {
      id: 2,
      title: translations.steps.concerns.title,
      description: translations.steps.concerns.description,
      icon: Heart,
      component: 'concerns'
    },
    {
      id: 3,
      title: translations.steps.skinTone.title,
      description: translations.steps.skinTone.description,
      icon: Palette,
      component: 'skinTone'
    },
    {
      id: 4,
      title: translations.steps.faceShape.title,
      description: translations.steps.faceShape.description,
      icon: User,
      component: 'faceShape'
    },
    {
      id: 5,
      title: translations.steps.piercings.title,
      description: translations.steps.piercings.description,
      icon: MapPin,
      component: 'piercings'
    }
  ];

  const progress = ((currentStep + 1) / steps.length) * 100;

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(prev => prev + 1);
    } else {
      submitQuiz();
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
    }
  };

  const updateQuizData = (field, value) => {
    setQuizData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleConcernToggle = (concern) => {
    setQuizData(prev => ({
      ...prev,
      concerns: prev.concerns.includes(concern)
        ? prev.concerns.filter(c => c !== concern)
        : [...prev.concerns, concern]
    }));
  };

  const handlePiercingToggle = (piercing) => {
    setQuizData(prev => ({
      ...prev,
      piercings: prev.piercings.includes(piercing)
        ? prev.piercings.filter(p => p !== piercing)
        : [...prev.piercings, piercing]
    }));
  };

  const isStepComplete = (stepIndex) => {
    const step = steps[stepIndex];
    switch (step.component) {
      case 'skinType':
        return !!quizData.skinType;
      case 'concerns':
        return quizData.concerns.length > 0;
      case 'skinTone':
        return !!quizData.skinTone && !!quizData.undertone;
      case 'faceShape':
        return !!quizData.faceShape;
      case 'piercings':
        return true; // Optional step
      default:
        return false;
    }
  };

  const canProceed = () => {
    return isStepComplete(currentStep);
  };

  const submitQuiz = async () => {
    setIsLoading(true);
    try {
      const response = await quizAPI.submitQuiz(quizData);
      console.log('Quiz response:', response); // Debug log
      const resultData = response.data || response;
      setResults({
        recommendations: resultData.recommendations || [],
        routine: resultData.routine || [],
        product_recommendations: resultData.product_recommendations || []
      });
      setShowResults(true);
      toast.success(translations.messages.quizCompleted);
    } catch (error) {
      console.error('Error submitting quiz:', error);
      
      // Fallback: Generate basic recommendations locally if backend is unavailable
      const fallbackRecommendations = [
        "Use a gentle cleanser suitable for your skin type",
        "Apply moisturizer twice daily to maintain hydration",
        "Use sunscreen with SPF 30+ every day",
        "Consider a serum for your specific skin concerns",
        "Stay hydrated and maintain a healthy diet"
      ];
      
      const fallbackRoutine = [
        {
          name: "Morning Cleanse",
          description: "Use a gentle cleanser to remove overnight buildup"
        },
        {
          name: "Apply Moisturizer", 
          description: "Hydrate your skin with a suitable moisturizer"
        },
        {
          name: "Sunscreen Protection",
          description: "Apply broad-spectrum SPF 30+ sunscreen"
        },
        {
          name: "Evening Cleanse",
          description: "Remove makeup and daily impurities"
        },
        {
          name: "Treatment Products",
          description: "Apply serums or treatments for specific concerns"
        },
        {
          name: "Night Moisturizer",
          description: "Use a nourishing night cream or moisturizer"
        }
      ];
      
      setResults({
        recommendations: fallbackRecommendations,
        routine: fallbackRoutine
      });
      setShowResults(true);
      toast.success('Quiz completed! (Using offline recommendations)');
    } finally {
      setIsLoading(false);
    }
  };

  const currentStepData = steps[currentStep];

  if (showResults) {
    return (
      <div className="min-h-screen gradient-bg py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="card"
          >
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-brand-coffee rounded-full flex items-center justify-center mx-auto mb-4">
                <Brain className="h-8 w-8 text-white" />
              </div>
              <h1 className="text-3xl font-serif font-bold text-brand-coffee mb-2">
                {translations.results.title}
              </h1>
              <p className="text-brand-coffee-light">
                {translations.results.subtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
              <div>
                <h3 className="text-xl font-semibold text-brand-coffee mb-4">
                  {translations.results.profileSummary}
                </h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-brand-coffee-light">{translations.results.skinType}</span>
                    <span className="font-medium text-brand-coffee capitalize">{quizData.skinType}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-brand-coffee-light">{translations.results.skinTone}</span>
                    <span className="font-medium text-brand-coffee capitalize">{quizData.skinTone}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-brand-coffee-light">{translations.results.undertone}</span>
                    <span className="font-medium text-brand-coffee capitalize">{quizData.undertone}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-brand-coffee-light">{translations.results.faceShape}</span>
                    <span className="font-medium text-brand-coffee capitalize">{quizData.faceShape}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-brand-coffee-light">{translations.results.concerns}</span>
                    <span className="font-medium text-brand-coffee">{quizData.concerns.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-brand-coffee-light">{translations.results.piercings}</span>
                    <span className="font-medium text-brand-coffee">{quizData.piercings.length}</span>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-brand-coffee mb-4">
                  {translations.results.aiRecommendations}
                </h3>
                <div className="space-y-2">
                  {Array.isArray(results.recommendations) && results.recommendations.map((rec, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span className="text-brand-coffee">{rec}</span>
                    </div>
                  ))}
                  {(!Array.isArray(results.recommendations) || results.recommendations.length === 0) && (
                    <div className="text-brand-coffee-light">No recommendations available</div>
                  )}
                </div>
              </div>
            </div>

            {/* Product Recommendations */}
            <div className="mb-8">
              <h3 className="text-xl font-semibold text-brand-coffee mb-4">
                Product Recommendations
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {(results.product_recommendations || []).length > 0 ? (
                  results.product_recommendations.map((product, idx) => (
                    <div key={idx} className="p-4 bg-brand-tortilla-light rounded-lg flex flex-col items-start">
                      {product.image_url ? (
                        <img src={product.image_url} alt={product.name} className="w-full h-32 object-contain mb-2 rounded bg-white" />
                      ) : (
                        <div className="w-full h-32 mb-2 rounded bg-brand-tortilla flex items-center justify-center text-brand-coffee-light text-sm">
                          Image coming soon
                        </div>
                      )}
                      <div className="font-bold text-brand-coffee text-lg mb-1">{product.name}</div>
                      <div className="text-brand-coffee-light mb-1">{product.brand}</div>
                      <div className="mb-1">{product.description}</div>
                      <div className="mb-1 text-brand-coffee">Price: {formatINR(product.price)}</div>
                      <div className="mb-1 text-brand-coffee-light">Category: {product.category}</div>
                      <div className="mb-1 text-brand-coffee-light">Ingredients: {(product.ingredients || []).join(', ')}</div>
                      {product.purchase_link && (
                        <a href={product.purchase_link} target="_blank" rel="noopener noreferrer" className="text-blue-600 underline mt-1">Buy Now</a>
                      )}
                    </div>
                  ))
                ) : (
                  <span className="text-brand-coffee-light">No product recommendations available.</span>
                )}
              </div>
            </div>

            <div className="mb-8">
              <h3 className="text-xl font-semibold text-brand-coffee mb-4">
                {translations.results.personalizedRoutine}
              </h3>
              <div className="space-y-4">
                {Array.isArray(results.routine) && results.routine.map((step, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center space-x-4 p-4 bg-brand-tortilla-light rounded-lg"
                  >
                    <div className="w-8 h-8 bg-brand-coffee text-white rounded-full flex items-center justify-center text-sm font-medium">
                      {index + 1}
                    </div>
                    <div className="flex-1">
                      <h4 className="font-medium text-brand-coffee">{step.name}</h4>
                      <p className="text-sm text-brand-coffee-light">{step.description}</p>
                    </div>
                  </motion.div>
                ))}
                {(!Array.isArray(results.routine) || results.routine.length === 0) && (
                  <div className="text-brand-coffee-light">No routine available</div>
                )}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => navigate('/dashboard')}
                className="btn-primary flex-1"
              >
                {translations.results.viewRecommendations}
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  setShowResults(false);
                  setCurrentStep(0);
                  setQuizData({
                    skinType: '',
                    concerns: [],
                    skinTone: '',
                    undertone: '',
                    faceShape: '',
                    piercings: []
                  });
                }}
                className="btn-secondary flex-1"
              >
                {translations.results.retakeQuiz}
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen gradient-bg py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <div className="w-16 h-16 bg-brand-coffee rounded-full flex items-center justify-center mx-auto mb-4">
            <Sparkles className="h-8 w-8 text-white" />
          </div>
          <h1 className="text-3xl font-serif font-bold text-brand-coffee mb-2">
            {translations.quiz.title}
          </h1>
          <p className="text-brand-coffee-light">
            {translations.quiz.subtitle}
          </p>
        </motion.div>

        {/* Progress Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mb-8"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-brand-coffee-light">
              {translations.quiz.step} {currentStep + 1} {translations.quiz.of} {steps.length}
            </span>
            <span className="text-sm text-brand-coffee-light">
              {Math.round(progress)}%
            </span>
          </div>
          <div className="w-full bg-brand-tortilla-dark rounded-full h-2">
            <motion.div
              className="bg-brand-coffee h-2 rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
        </motion.div>

        {/* Step Indicator */}
        <div className="flex justify-center mb-8">
          <div className="flex space-x-2">
            {steps.map((step, index) => (
              <div
                key={step.id}
                className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-sm ${
                  index === currentStep
                    ? 'bg-brand-coffee text-white'
                    : index < currentStep
                    ? 'bg-brand-tortilla text-brand-coffee'
                    : 'bg-white text-brand-coffee-light border border-brand-tortilla'
                }`}
              >
                <step.icon className="h-4 w-4" />
                <span className="hidden sm:inline">{step.title}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Question Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.3 }}
            className="card"
          >
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-brand-tortilla rounded-full flex items-center justify-center">
                <currentStepData.icon className="h-6 w-6 text-brand-coffee" />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-brand-coffee">
                  {currentStepData.title}
                </h2>
                <p className="text-brand-coffee-light">
                  {currentStepData.description}
                </p>
              </div>
            </div>

            {/* Step Content */}
            <div className="mb-8">
              {currentStepData.component === 'skinType' && (
                <SkinTypeSelector
                  selectedType={quizData.skinType}
                  onSelect={(type) => updateQuizData('skinType', type)}
                />
              )}

              {currentStepData.component === 'concerns' && (
                <SkinConcernTags
                  selectedConcerns={quizData.concerns}
                  onToggle={handleConcernToggle}
                  maxSelections={5}
                />
              )}

              {currentStepData.component === 'skinTone' && (
                <SkinTonePicker
                  selectedTone={quizData.skinTone}
                  selectedUndertone={quizData.undertone}
                  onToneSelect={(tone) => updateQuizData('skinTone', tone)}
                  onUndertoneSelect={(undertone) => updateQuizData('undertone', undertone)}
                />
              )}

              {currentStepData.component === 'faceShape' && (
                <FaceShapeSelector
                  selectedShape={quizData.faceShape}
                  onSelect={(shape) => updateQuizData('faceShape', shape)}
                />
              )}

              {currentStepData.component === 'piercings' && (
                <PiercingZoneSelector
                  selectedPiercings={quizData.piercings}
                  onToggle={handlePiercingToggle}
                />
              )}
            </div>

            {/* Navigation */}
            <div className="flex justify-between">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handlePrevious}
                disabled={currentStep === 0}
                className="btn-secondary disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ChevronLeft className="h-4 w-4 mr-2" />
                {translations.quiz.previous}
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleNext}
                disabled={!canProceed()}
                className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {currentStep === steps.length - 1 ? (
                  <>
                    {isLoading ? (
                      <div className="flex items-center space-x-2">
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        <span>{translations.quiz.loading}</span>
                      </div>
                    ) : (
                      <>
                        {translations.quiz.getResults}
                        <ArrowRight className="h-4 w-4 ml-2" />
                      </>
                    )}
                  </>
                ) : (
                  <>
                    {translations.quiz.next}
                    <ChevronRight className="h-4 w-4 ml-2" />
                  </>
                )}
              </motion.button>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Skip to Dashboard */}
        {isAuthenticated && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-center mt-6"
          >
            <button
              onClick={() => navigate('/dashboard')}
              className="text-brand-coffee-light hover:text-brand-coffee transition-colors"
            >
              {translations.quiz.skipToDashboard}
            </button>
          </motion.div>
        )}
      </div>

      {/* AI Assistant */}
      <AIAssistant
        userProfile={quizData}
        isOpen={isAIOpen}
        onToggle={() => setIsAIOpen(!isAIOpen)}
      />
    </div>
  );
};

export default EnhancedSkinQuiz;