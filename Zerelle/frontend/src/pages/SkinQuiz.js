import { AnimatePresence, motion } from 'framer-motion';
import {
    ArrowRight,
    Brain,
    CheckCircle,
    ChevronLeft,
    ChevronRight,
    Sparkles,
    Star
} from 'lucide-react';
import { useState } from 'react';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../utils/AuthContext';
import { quizAPI } from '../utils/api';

const SkinQuiz = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [results, setResults] = useState(null);
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  // Internationalization strings
  const t = {
    previous: 'Previous',
    next: 'Next',
    getResults: 'Get Results',
    analyzing: 'Analyzing...',
    skipQuiz: 'Skip quiz and go to dashboard'
  };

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

  // Format ingredient labels like "hyaluronic_acid" -> "Hyaluronic Acid"
  const formatIngredient = (val) => {
    if (!val) return '';
    const cleaned = String(val).replace(/[_-]+/g, ' ').trim();
    const preserve = new Set(['BHA', 'AHA', 'PHA', 'SPF', 'EGCG', 'HA', 'UV']);
    return cleaned
      .split(' ')
      .map((w) => {
        const upper = w.toUpperCase();
        if (preserve.has(upper)) return upper;
        return w.charAt(0).toUpperCase() + w.slice(1);
      })
      .join(' ');
  };

  // Brief ingredient rationale for UX clarity
  const getIngredientReason = (val) => {
    const key = String(val || '').toLowerCase();
    if (key.includes('hyaluronic')) return 'Boosts hydration and plumps skin.';
    if (key.includes('niacinamide')) return 'Helps with oil control and brightening.';
    if (key.includes('retinol')) return 'Supports anti-aging and skin renewal (evening use).';
    if (key.includes('vitamin c') || key.includes('vitamin_c')) return 'Brightens tone and provides antioxidant protection (AM).';
    if (key.includes('salicylic')) return 'Unclogs pores and targets acne (BHA).';
    if (key.includes('glycolic')) return 'Smooths texture and promotes glow (AHA).';
    if (key.includes('ceramide')) return 'Strengthens skin barrier and reduces sensitivity.';
    if (key.includes('peptide')) return 'Firms the skin and supports repair.';
    return 'Recommended based on your profile.';
  };

  const questions = [
    {
      id: 1,
      question: "What's your primary skin concern?",
      type: "single",
      options: [
        { value: "acne", label: "Acne & Breakouts", icon: "🔥" },
        { value: "aging", label: "Aging & Wrinkles", icon: "⏰" },
        { value: "dryness", label: "Dryness & Dehydration", icon: "💧" },
        { value: "sensitivity", label: "Sensitivity & Redness", icon: "🌹" },
        { value: "hyperpigmentation", label: "Dark Spots & Uneven Tone", icon: "✨" },
        { value: "oiliness", label: "Oiliness & Shine", icon: "💎" }
      ]
    },
    {
      id: 2,
      question: "How would you describe your skin type?",
      type: "single",
      options: [
        { value: "dry", label: "Dry - Feels tight and flaky", icon: "🏜️" },
        { value: "normal", label: "Normal - Balanced and comfortable", icon: "⚖️" },
        { value: "oily", label: "Oily - Shiny and prone to breakouts", icon: "💎" },
        { value: "combination", label: "Combination - Oily T-zone, dry elsewhere", icon: "🎭" },
        { value: "sensitive", label: "Sensitive - Easily irritated", icon: "🌹" }
      ]
    },
    {
      id: 3,
      question: "What's your age range?",
      type: "single",
      options: [
        { value: "18-25", label: "18-25 years", icon: "🌸" },
        { value: "26-35", label: "26-35 years", icon: "🌺" },
        { value: "36-45", label: "36-45 years", icon: "🌻" },
        { value: "46-55", label: "46-55 years", icon: "🌼" },
        { value: "55+", label: "55+ years", icon: "🌷" }
      ]
    },
    {
      id: 4,
      question: "How much time do you want to spend on your skincare routine?",
      type: "single",
      options: [
        { value: "minimal", label: "Minimal - 2-3 products max", icon: "⚡" },
        { value: "moderate", label: "Moderate - 4-6 products", icon: "⏱️" },
        { value: "extensive", label: "Extensive - 7+ products", icon: "🕐" }
      ]
    },
    {
      id: 5,
      question: "What's your budget range for skincare products?",
      type: "single",
      options: [
        { value: "budget", label: "Budget-friendly (₹800–₹2,500 per product)", icon: "💰" },
        { value: "mid-range", label: "Mid-range (₹2,500–₹6,500 per product)", icon: "💎" },
        { value: "luxury", label: "Luxury (₹6,500+ per product)", icon: "👑" }
      ]
    },
    {
      id: 6,
      question: "Which ingredients are you interested in? (Select all that apply)",
      type: "multiple",
      options: [
        { value: "retinol", label: "Retinol", icon: "🌟" },
        { value: "vitamin_c", label: "Vitamin C", icon: "🍊" },
        { value: "hyaluronic_acid", label: "Hyaluronic Acid", icon: "💧" },
        { value: "niacinamide", label: "Niacinamide", icon: "✨" },
        { value: "peptides", label: "Peptides", icon: "🧬" },
        { value: "ceramides", label: "Ceramides", icon: "🛡️" },
        { value: "salicylic_acid", label: "Salicylic Acid", icon: "🌿" },
        { value: "glycolic_acid", label: "Glycolic Acid", icon: "🍋" }
      ]
    },
    {
      id: 7,
      question: "What's your skin goal?",
      type: "single",
      options: [
        { value: "clear_acne", label: "Clear acne and prevent breakouts", icon: "🎯" },
        { value: "anti_aging", label: "Reduce fine lines and wrinkles", icon: "⏰" },
        { value: "brighten", label: "Brighten and even skin tone", icon: "✨" },
        { value: "hydrate", label: "Hydrate and plump skin", icon: "💧" },
        { value: "calm", label: "Calm sensitive skin", icon: "🕊️" },
        { value: "maintain", label: "Maintain healthy skin", icon: "🌿" }
      ]
    },
    {
      id: 8,
      question: "What's your typical climate or environment?",
      type: "single",
      options: [
        { value: "hot_humid", label: "Hot & Humid", icon: "🌤️" },
        { value: "cold_dry", label: "Cold & Dry", icon: "❄️" },
        { value: "temperate", label: "Temperate", icon: "🌦️" },
        { value: "variable", label: "Variable (frequent changes)", icon: "🌪️" }
      ]
    },
    {
      id: 9,
      question: "How sensitive is your skin?",
      type: "single",
      options: [
        { value: "low", label: "Low - rarely irritated", icon: "🟢" },
        { value: "medium", label: "Medium - sometimes irritated", icon: "🟡" },
        { value: "high", label: "High - easily irritated", icon: "🔴" }
      ]
    },
    {
      id: 10,
      question: "Lifestyle factors (Select all that apply)",
      type: "multiple",
      options: [
        { value: "outdoor_exposure", label: "Frequent outdoor exposure", icon: "🏃" },
        { value: "pollution_exposure", label: "High pollution exposure", icon: "🏙️" },
        { value: "stress", label: "High stress levels", icon: "⚠️" },
        { value: "sleep_deprivation", label: "Irregular or low sleep", icon: "🛌" },
        { value: "frequent_travel", label: "Frequent travel", icon: "✈️" }
      ]
    }
  ];

  const progress = ((currentQuestion + 1) / questions.length) * 100;

  const handleAnswer = (questionId, answer) => {
    const question = questions.find(q => q.id === questionId);
    
    if (question.type === 'multiple') {
      setAnswers(prev => ({
        ...prev,
        [questionId]: prev[questionId] 
          ? prev[questionId].includes(answer)
            ? prev[questionId].filter(a => a !== answer)
            : [...prev[questionId], answer]
          : [answer]
      }));
    } else {
      setAnswers(prev => ({
        ...prev,
        [questionId]: answer
      }));
    }
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(prev => prev + 1);
    } else {
      submitQuiz();
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(prev => prev - 1);
    }
  };

  const submitQuiz = async () => {
    setIsLoading(true);
    try {
      // Map numeric answers to backend-expected payload
      const payload = {
        skinType: answers[2] || '',
        concerns: answers[1] ? [answers[1]] : [],
        age: answers[3] || '',
        currentRoutine: answers[4] || '',
        budget: answers[5] || 'mid-range',
        ingredients: Array.isArray(answers[6]) ? answers[6] : [],
        goals: answers[7] ? [answers[7]] : [],
        climate: answers[8] || '',
        skinSensitivity: answers[9] || '',
        lifestyleFactors: Array.isArray(answers[10]) ? answers[10] : []
      };

      const response = await quizAPI.submitQuiz(payload);
      const serverData = response.data;

      // Preserve server response and augment with UI-friendly fields
      setResults({
        ...serverData,
        recommendedIngredients: payload.ingredients
      });
      setShowResults(true);
      toast.success('Quiz completed! Here are your personalized recommendations.');
    } catch (error) {
      console.error('Error submitting quiz:', error);
      
      // Fallback: Generate basic recommendations locally if backend is unavailable
      const fallbackResults = {
        recommendations: [
          "Use a gentle cleanser suitable for your skin type",
          "Apply moisturizer twice daily to maintain hydration",
          "Use sunscreen with SPF 30+ every day",
          "Consider a serum for your specific skin concerns",
          "Stay hydrated and maintain a healthy diet"
        ],
        routine: [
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
        ],
        recommendedIngredients: Array.isArray(answers[6]) ? answers[6] : []
      };
      
      setResults(fallbackResults);
      setShowResults(true);
      toast.success('Quiz completed! (Using offline recommendations)');
    } finally {
      setIsLoading(false);
    }
  };

  const currentQuestionData = questions[currentQuestion];
  const currentAnswer = answers[currentQuestionData?.id];

  if (showResults && results) {
    return (
      <div className="min-h-screen gradient-bg pt-12 pb-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="card"
          >
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-zerelle-coffee rounded-full flex items-center justify-center mx-auto mb-4">
                <Brain className="h-8 w-8 text-white" />
              </div>
              <h1 className="text-3xl font-serif font-bold text-zerelle-coffee mb-2">
                {`Here’s your custom skincare routine${user?.full_name ? ", " + user.full_name : user?.name ? ", " + user.name : ''}!`}
              </h1>
              <p className="text-zerelle-coffee-light">
                Based on your answers, here's what we recommend for your skin
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
              <div>
                <h3 className="text-xl font-semibold text-zerelle-coffee mb-4">
                  Your Skin Profile
                </h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-zerelle-coffee-light">Skin Type:</span>
                    <span className="font-medium text-zerelle-coffee">{results.data?.skin_type || results.skinType || '-'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-zerelle-coffee-light">Primary Concern:</span>
                    <span className="font-medium text-zerelle-coffee">{results.data?.skin_concerns?.[0] || results.primaryConcern || '-'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-zerelle-coffee-light">Routine Type:</span>
                    <span className="font-medium text-zerelle-coffee">{results.data?.current_routine || results.routineType || '-'}</span>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-zerelle-coffee mb-4">
                  Recommended Ingredients
                </h3>
                <div className="space-y-2">
                  {results.recommendedIngredients?.length > 0 ? (
                    results.recommendedIngredients.map((ingredient, index) => (
                      <div key={index} className="flex items-center space-x-2">
                        <CheckCircle className="h-4 w-4 text-green-500 mt-0.5" />
                        <div>
                          <span className="text-zerelle-coffee align-middle">{formatIngredient(ingredient)}</span>
                          <div className="text-xs text-zerelle-coffee-light">{getIngredientReason(ingredient)}</div>
                        </div>
                      </div>
                    ))
                  ) : (
                    <span className="text-zerelle-coffee-light">No specific ingredients recommended.</span>
                  )}
                </div>
              </div>
            </div>

            {/* Product Recommendations */}
            <div className="mb-8">
              <h3 className="text-xl font-semibold text-zerelle-coffee mb-4">
                Product Recommendations
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {(results.product_recommendations || []).length > 0 ? (
                  results.product_recommendations.map((product, idx) => (
                    <div key={idx} className="p-4 bg-zerelle-tortilla-light rounded-lg flex flex-col items-start">
                      {product.image_url ? (
                        <img src={product.image_url} alt={product.name} className="w-full h-32 object-contain mb-2 rounded bg-white" />
                      ) : (
                        <div className="w-full h-32 mb-2 rounded bg-zerelle-tortilla-dark flex items-center justify-center text-zerelle-coffee-light text-sm">
                          Image coming soon
                        </div>
                      )}
                      <div className="font-bold text-zerelle-coffee text-lg mb-1">{product.name}</div>
                      <div className="text-zerelle-coffee-light mb-1">{product.brand}</div>
                      {/* Ratings */}
                      {product.rating && (
                        <div className="flex items-center space-x-1 mb-1">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} className={`h-4 w-4 ${i < Math.round(product.rating) ? 'text-yellow-500 fill-current' : 'text-gray-300'}`} />
                          ))}
                          <span className="text-xs text-zerelle-coffee-light">{Number(product.rating).toFixed ? Number(product.rating).toFixed(1) : product.rating}</span>
                        </div>
                      )}
                      <div className="mb-1">{product.description}</div>
                      <div className="mb-1 text-zerelle-coffee">Price: {formatINR(product.price)}</div>
                      <div className="mb-1 text-zerelle-coffee-light">Category: {formatIngredient(product.category)}</div>
                      <div className="mb-1 text-zerelle-coffee-light">Ingredients: {(product.ingredients || []).map(formatIngredient).join(', ')}</div>
                      {product.purchase_link && (
                        <a href={product.purchase_link} target="_blank" rel="noopener noreferrer" className="btn-primary mt-2 inline-flex items-center">Buy Now</a>
                      )}
                    </div>
                  ))
                ) : (
                  <span className="text-zerelle-coffee-light">No product recommendations available.</span>
                )}
              </div>
            </div>

            <div className="mb-8">
              <h3 className="text-xl font-semibold text-zerelle-coffee mb-4">
                Your Custom Routine
              </h3>
              <div className="space-y-4">
                {(Array.isArray(results.routine) ? results.routine : []).map((step, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center space-x-4 p-4 bg-zerelle-tortilla-light rounded-lg"
                  >
                    <div className="w-8 h-8 bg-zerelle-coffee text-white rounded-full flex items-center justify-center text-sm font-medium">
                      {index + 1}
                    </div>
                    <div className="flex-1">
                      <h4 className="font-medium text-zerelle-coffee">{step.name}</h4>
                      <p className="text-sm text-zerelle-coffee-light">{step.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => navigate('/dashboard')}
                className="btn-primary flex-1"
              >
                View Full Recommendations
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  setShowResults(false);
                  setCurrentQuestion(0);
                  setAnswers({});
                }}
                className="btn-secondary flex-1"
              >
                Retake Quiz
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen gradient-bg py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <div className="w-16 h-16 bg-zerelle-coffee rounded-full flex items-center justify-center mx-auto mb-4">
            <Sparkles className="h-8 w-8 text-white" />
          </div>
          <h1 className="text-3xl font-serif font-bold text-zerelle-coffee mb-2">
            Skin Quiz
          </h1>
          <p className="text-zerelle-coffee-light">
            Answer a few questions to get personalized skincare recommendations
          </p>
        </motion.div>

        {/* Progress Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mb-8"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-zerelle-coffee-light">
              Question {currentQuestion + 1} of {questions.length}
            </span>
            <span className="text-sm text-zerelle-coffee-light">
              {Math.round(progress)}%
            </span>
          </div>
          <div className="w-full bg-zerelle-tortilla-dark rounded-full h-2">
            <motion.div
              className="bg-zerelle-coffee h-2 rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
        </motion.div>

        {/* Question Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentQuestion}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.3 }}
            className="card"
          >
            <h2 className="text-xl font-semibold text-zerelle-coffee mb-6">
              {currentQuestionData.question}
            </h2>

            <div className="space-y-3 mb-8">
              {currentQuestionData.options.map((option) => {
                const isSelected = currentQuestionData.type === 'multiple'
                  ? currentAnswer?.includes(option.value)
                  : currentAnswer === option.value;

                return (
                  <motion.button
                    key={option.value}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleAnswer(currentQuestionData.id, option.value)}
                    className={`w-full p-4 rounded-lg border-2 transition-all duration-200 text-left ${
                      isSelected
                        ? 'border-zerelle-coffee bg-zerelle-tortilla'
                        : 'border-zerelle-tortilla-dark hover:border-zerelle-coffee-light'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <span className="text-2xl">{option.icon}</span>
                      <span className={`font-medium ${
                        isSelected ? 'text-zerelle-coffee' : 'text-zerelle-coffee-light'
                      }`}>
                        {option.label}
                      </span>
                      {isSelected && (
                        <CheckCircle className="h-5 w-5 text-zerelle-coffee ml-auto" />
                      )}
                    </div>
                  </motion.button>
                );
              })}
            </div>

            {/* Navigation */}
            <div className="flex justify-between">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handlePrevious}
                disabled={currentQuestion === 0}
                className="btn-secondary disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ChevronLeft className="h-4 w-4 mr-2" />
                {t.previous}
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleNext}
                disabled={!currentAnswer || (Array.isArray(currentAnswer) && currentAnswer.length === 0)}
                className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {currentQuestion === questions.length - 1 ? (
                  <>
                    {isLoading ? (
                      <div className="flex items-center space-x-2">
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        <span>{t.analyzing}</span>
                      </div>
                    ) : (
                      <>
                        {t.getResults}
                        <ArrowRight className="h-4 w-4 ml-2" />
                      </>
                    )}
                  </>
                ) : (
                  <>
                    {t.next}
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
              className="text-zerelle-coffee-light hover:text-zerelle-coffee transition-colors"
            >
              {t.skipQuiz}
            </button>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default SkinQuiz;
