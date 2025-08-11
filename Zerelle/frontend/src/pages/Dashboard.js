import { motion } from 'framer-motion';
import {
    Calendar,
    CheckCircle,
    Clock,
    Heart,
    Plus,
    Settings,
    ShoppingBag,
    Sparkles,
    TrendingUp,
    User
} from 'lucide-react';
import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { useAuth } from '../utils/AuthContext';
import { productAPI } from '../utils/api';

// Translation object for internationalization
const translations = {
  greeting: {
    morning: 'Good morning',
    afternoon: 'Good afternoon',
    evening: 'Good evening'
  },
  dashboard: {
    title: "Here's your personalized skincare dashboard",
    loading: 'Loading your dashboard...',
    retakeQuiz: 'Retake Quiz',
    savedProducts: 'Saved Products',
    daysStreak: 'Days Streak',
    skinHealth: 'Skin Health',
    recommendedForYou: 'Recommended for You',
    viewAll: 'View all',
    todaysRoutine: "Today's Routine",
    recentActivity: 'Recent Activity',
    quickActions: 'Quick Actions',
    browseProducts: 'Browse Products',
    updatePreferences: 'Update Preferences',
    viewWishlist: 'View Wishlist',
    editProfile: 'Edit Profile',
    skinType: 'Skin Type:',
    primaryConcern: 'Primary Concern:',
    memberSince: 'Member Since:',
    combination: 'Combination',
    antiAging: 'Anti-aging',
    march2024: 'March 2024'
  },
  routine: {
    gentleCleanser: 'Gentle Cleanser',
    vitaminCSerum: 'Vitamin C Serum',
    moisturizer: 'Moisturizer',
    sunscreen: 'Sunscreen',
    doubleCleanse: 'Double Cleanse',
    retinol: 'Retinol'
  },
  products: {
    ceraVe: 'CeraVe Hydrating Cleanser',
    skinceuticals: 'SkinCeuticals C E Ferulic',
    neutrogena: 'Neutrogena Hydro Boost',
    laRochePosay: 'La Roche-Posay Anthelios',
    banila: 'Banila Co Clean It Zero',
    theOrdinary: 'The Ordinary Retinol 0.5%'
  },
  activity: {
    completedQuiz: 'Completed skin quiz',
    addedToWishlist: 'Added "Vitamin C Serum" to wishlist',
    updatedRoutine: 'Updated morning routine'
  },
  time: {
    justNow: 'Just now',
    dayAgo: 'day',
    daysAgo: 'days',
    hourAgo: 'hour',
    hoursAgo: 'hours',
    ago: 'ago'
  }
};

const Dashboard = () => {
  const { user } = useAuth();
  const [recommendations, setRecommendations] = useState([]);
  const [savedProducts, setSavedProducts] = useState([]);
  const [recentActivity, setRecentActivity] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [recsResponse, savedResponse] = await Promise.all([
        productAPI.getRecommendations(),
        productAPI.getAll({ saved: true })
      ]);
      
      setRecommendations(recsResponse.data);
      setSavedProducts(savedResponse.data);
      
      // Mock recent activity
      setRecentActivity([
        {
          id: 1,
          type: 'quiz_completed',
          message: translations.activity.completedQuiz,
          timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
          icon: Sparkles
        },
        {
          id: 2,
          type: 'product_added',
          message: translations.activity.addedToWishlist,
          timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000),
          icon: Heart
        },
        {
          id: 3,
          type: 'routine_updated',
          message: translations.activity.updatedRoutine,
          timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000),
          icon: Settings
        }
      ]);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
      toast.error('Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  const handleAddToWishlist = (product) => {
    toast.success(`${product.name} added to wishlist`);
  };

  const handleAddToCart = (product) => {
    toast.success(`${product.name} added to cart`);
  };

  const handleAddToRoutine = (product) => {
    toast.success(`${product.name} added to routine`);
  };

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return translations.greeting.morning;
    if (hour < 17) return translations.greeting.afternoon;
    return translations.greeting.evening;
  };

  const formatTime = (d) => {
    const now = new Date();
    const date = d instanceof Date ? d : new Date(d);
    const diffMs = now - date;
    const oneHour = 1000 * 60 * 60;
    const oneDay = oneHour * 24;
    const oneWeek = oneDay * 7;

    if (diffMs < oneDay) {
      const hours = Math.max(1, Math.floor(diffMs / oneHour));
      return `${hours} ${hours > 1 ? translations.time.hoursAgo : translations.time.hourAgo} ${translations.time.ago}`;
    }
    if (diffMs < 2 * oneDay) return 'Yesterday';
    if (diffMs < oneWeek) {
      return date.toLocaleDateString(undefined, { weekday: 'long' });
    }
    return date.toLocaleDateString();
  };

  // Render a stable shell immediately; dynamic parts show skeletons when loading

  return (
    <div className="min-h-screen gradient-bg py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-serif font-bold text-brand-coffee">
                {getGreeting()}, {user?.name || 'there'}! ✨
              </h1>
              <p className="text-brand-coffee-light mt-1">
                {translations.dashboard.title}
              </p>
            </div>
            <Link to="/quiz" className="btn-primary">
              <Plus className="h-4 w-4 mr-2" />
              {translations.dashboard.retakeQuiz}
            </Link>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Quick Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="grid grid-cols-1 md:grid-cols-3 gap-6"
            >
              <div className="card text-center">
                <div className="w-12 h-12 bg-brand-tortilla rounded-full flex items-center justify-center mx-auto mb-3">
                  <Heart className="h-6 w-6 text-brand-coffee" />
                </div>
                <div className="text-2xl font-bold text-brand-coffee mb-1">
                  {loading ? (
                    <div className="h-6 w-10 bg-gray-200 rounded animate-pulse mx-auto"></div>
                  ) : (
                    savedProducts.length
                  )}
                </div>
                <div className="text-brand-coffee-light text-sm">
                  <Link to="/wishlist" className="hover:underline">{translations.dashboard.savedProducts}</Link>
                </div>
              </div>
              
              <div className="card text-center">
                <div className="w-12 h-12 bg-brand-tortilla rounded-full flex items-center justify-center mx-auto mb-3">
                  <Clock className="h-6 w-6 text-brand-coffee" />
                </div>
                <div className="text-2xl font-bold text-brand-coffee mb-1">
                  {loading ? (
                    <div className="h-6 w-10 bg-gray-200 rounded animate-pulse mx-auto"></div>
                  ) : (
                    7
                  )}
                </div>
                <div className="text-brand-coffee-light text-sm">
                  <Link to="/dashboard" className="hover:underline">{translations.dashboard.daysStreak}</Link>
                </div>
              </div>
              
              <div className="card text-center">
                <div className="w-12 h-12 bg-brand-tortilla rounded-full flex items-center justify-center mx-auto mb-3">
                  <TrendingUp className="h-6 w-6 text-brand-coffee" />
                </div>
                <div className="text-2xl font-bold text-brand-coffee mb-1">
                  {loading ? (
                    <div className="h-6 w-16 bg-gray-200 rounded animate-pulse mx-auto"></div>
                  ) : (
                    '85%'
                  )}
                </div>
                <div className="text-brand-coffee-light text-sm">
                  <Link to="/dashboard" className="hover:underline">{translations.dashboard.skinHealth}</Link>
                </div>
                <div className="mt-2 w-full bg-brand-tortilla h-2 rounded-full">
                  <div className="h-2 bg-green-500 rounded-full" style={{ width: '85%' }} />
                </div>
              </div>
            </motion.div>

            {/* Personalized Recommendations */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-serif font-bold text-brand-coffee">
                  {translations.dashboard.recommendedForYou}
                </h2>
                <Link to="/products" className="text-brand-coffee hover:text-brand-coffee-light transition-colors">
                  {translations.dashboard.viewAll}
                </Link>
              </div>
              
               {loading ? (
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6 min-h-[300px]">
                   {[0,1,2,3].map((i) => (
                     <div key={i} className="card p-4 animate-pulse">
                       <div className="w-full h-48 bg-gray-200 rounded mb-4"></div>
                       <div className="h-5 bg-gray-200 rounded w-3/4 mb-2"></div>
                       <div className="h-4 bg-gray-200 rounded w-1/2 mb-4"></div>
                       <div className="h-4 bg-gray-200 rounded w-2/3"></div>
                     </div>
                   ))}
                 </div>
               ) : recommendations.length === 0 ? (
                 <div className="p-6 border border-brand-tortilla rounded-lg bg-white text-center text-brand-coffee-light">
                   No recommendations yet. Try updating your preferences or taking the quiz.
                 </div>
               ) : (
                 <div className="overflow-x-auto">
                   <div className="flex space-x-4 pb-2 snap-x snap-mandatory">
                     {recommendations.map((product, index) => (
                       <motion.div
                         key={product.id || index}
                         initial={{ opacity: 0, y: 20 }}
                         animate={{ opacity: 1, y: 0 }}
                         transition={{ delay: 0.2 + index * 0.05 }}
                         className="min-w-[280px] snap-start"
                       >
                         <ProductCard
                           product={product}
                           onAddToWishlist={handleAddToWishlist}
                           onAddToCart={handleAddToCart}
                           onAddToRoutine={handleAddToRoutine}
                         />
                       </motion.div>
                     ))}
                   </div>
                 </div>
               )}
            </motion.div>

            {/* Today's Routine */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="card"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-serif font-bold text-brand-coffee">
                  {translations.dashboard.todaysRoutine}
                </h2>
                <div className="flex items-center space-x-2 text-brand-coffee-light">
                  <Calendar className="h-4 w-4" />
                  <span className="text-sm">{new Date().toLocaleDateString()}</span>
                </div>
              </div>

              <div className="space-y-4">
                {[
                  { time: 'AM', step: translations.routine.gentleCleanser, status: 'completed', product: translations.products.ceraVe, duration: 2 },
                  { time: 'AM', step: translations.routine.vitaminCSerum, status: 'completed', product: translations.products.skinceuticals, duration: 1 },
                  { time: 'AM', step: translations.routine.moisturizer, status: 'pending', product: translations.products.neutrogena, duration: 1 },
                  { time: 'AM', step: translations.routine.sunscreen, status: 'pending', product: translations.products.laRochePosay, duration: 1 },
                  { time: 'PM', step: translations.routine.doubleCleanse, status: 'pending', product: translations.products.banila, duration: 3 },
                  { time: 'PM', step: translations.routine.retinol, status: 'pending', product: translations.products.theOrdinary, duration: 1 }
                ].map((routine, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 + index * 0.1 }}
                    className={`flex items-center space-x-4 p-4 rounded-lg border cursor-pointer ${
                      routine.status === 'completed' 
                        ? 'bg-green-50 border-green-200' 
                        : 'bg-brand-tortilla-light border-brand-tortilla'
                    }`}
                    onClick={() => toast.success(`Step: ${routine.step} — ${routine.duration} min`)}
                  >
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                      routine.status === 'completed' 
                        ? 'bg-green-500 text-white' 
                        : 'bg-brand-coffee text-white'
                    }`}>
                      {routine.status === 'completed' ? (
                        <CheckCircle className="h-4 w-4" />
                      ) : (
                        <span className="text-sm font-medium">{index + 1}</span>
                      )}
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex items-center space-x-2">
                        <span className={`text-xs font-medium px-2 py-1 rounded ${routine.time === 'AM' ? 'text-blue-700 bg-blue-100' : 'text-purple-700 bg-purple-100'}`}>
                          {routine.time}
                        </span>
                        <h3 className="font-medium text-brand-coffee">{routine.step}</h3>
                        <span className="text-xs text-brand-coffee-light">• {routine.duration} min</span>
                      </div>
                      <p className="text-sm text-brand-coffee-light">{routine.product}</p>
                    </div>
                    
                    {routine.status === 'pending' && (
                      <button className="text-brand-coffee hover:text-brand-coffee-light transition-colors" title="Mark complete">
                        <CheckCircle className="h-5 w-5" />
                      </button>
                    )}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* User Profile */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="card"
            >
              <div className="flex items-center space-x-4 mb-4">
                <div className="w-16 h-16 bg-brand-coffee rounded-full flex items-center justify-center">
                  <User className="h-8 w-8 text-white" />
                </div>
                <div>
                  {loading ? (
                    <>
                      <div className="h-5 w-32 bg-gray-200 rounded animate-pulse mb-2"></div>
                      <div className="h-4 w-40 bg-gray-200 rounded animate-pulse"></div>
                    </>
                  ) : (
                    <>
                      <h3 className="font-semibold text-brand-coffee">{user?.name}</h3>
                      <p className="text-sm text-brand-coffee-light">{user?.email}</p>
                    </>
                  )}
                </div>
              </div>
              
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-brand-coffee-light">{translations.dashboard.skinType}</span>
                  <span className="font-medium text-brand-coffee">{translations.dashboard.combination}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-brand-coffee-light">{translations.dashboard.primaryConcern}</span>
                  <span className="font-medium text-brand-coffee">{translations.dashboard.antiAging}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-brand-coffee-light">{translations.dashboard.memberSince}</span>
                  <span className="font-medium text-brand-coffee">{translations.dashboard.march2024}</span>
                </div>
              </div>
              
              <Link to="/profile" className="btn-secondary w-full mt-4 flex items-center justify-center">
                <Settings className="h-4 w-4 mr-2" />
                {translations.dashboard.editProfile}
              </Link>
            </motion.div>

            {/* Recent Activity */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="card"
            >
              <h3 className="text-lg font-semibold text-brand-coffee mb-4">
                {translations.dashboard.recentActivity}
              </h3>
              
              <div className="space-y-4">
                {loading ? (
                  [1,2,3].map((i) => (
                    <div key={i} className="flex items-start space-x-3">
                      <div className="w-8 h-8 bg-gray-200 rounded-full flex-shrink-0 animate-pulse"></div>
                      <div className="flex-1 min-w-0">
                        <div className="h-4 bg-gray-200 rounded w-3/4 mb-2 animate-pulse"></div>
                        <div className="h-3 bg-gray-200 rounded w-1/4 animate-pulse"></div>
                      </div>
                    </div>
                  ))
                ) : (
                  recentActivity.map((activity) => (
                    <div key={activity.id} className="flex items-start space-x-3">
                      <div className="w-8 h-8 bg-brand-tortilla rounded-full flex items-center justify-center flex-shrink-0">
                        <activity.icon className="h-4 w-4 text-brand-coffee" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm text-brand-coffee">{activity.message}</p>
                        <p className="text-xs text-brand-coffee-light">
                          {formatTime(activity.timestamp)}
                        </p>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </motion.div>

            {/* Quick Actions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="card"
            >
              <h3 className="text-lg font-semibold text-brand-coffee mb-4">
                {translations.dashboard.quickActions}
              </h3>
              
              <div className="space-y-3">
                <Link to="/products" className="flex items-center space-x-3 p-3 rounded-lg hover:bg-brand-tortilla-light transition-colors">
                  <ShoppingBag className="h-5 w-5 text-brand-coffee" />
                  <span className="text-brand-coffee">{translations.dashboard.browseProducts}</span>
                </Link>
                
                <Link to="/quiz" className="flex items-center space-x-3 p-3 rounded-lg hover:bg-brand-tortilla-light transition-colors">
                  <Sparkles className="h-5 w-5 text-brand-coffee" />
                  <span className="text-brand-coffee">{translations.dashboard.updatePreferences}</span>
                </Link>
                
                <Link to="/wishlist" className="flex items-center space-x-3 p-3 rounded-lg hover:bg-brand-tortilla-light transition-colors">
                  <Heart className="h-5 w-5 text-brand-coffee" />
                  <span className="text-brand-coffee">{translations.dashboard.viewWishlist}</span>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;