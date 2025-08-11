import { motion } from 'framer-motion';
import {
    ArrowRight,
    Brain,
    Heart,
    Shield,
    Sparkles,
    Star,
    Users,
    Zap
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '../utils/AuthContext';
import React, { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { reviewsAPI } from '../utils/api';
import heroImg from '../assets/images/home-hero.jpg';

// Translation object for internationalization
const translations = {
  hero: {
    title: "Your Skin's",
    subtitle: 'Perfect Match',
    description: 'Discover personalized skincare recommendations powered by AI. Get products that truly work for your unique skin type and concerns.',
    goToDashboard: 'Go to Dashboard',
    takeSkinQuiz: 'Take Skin Quiz',
    enhancedQuiz: 'Enhanced Quiz',
    browseProducts: 'Browse Products',
    aiAnalyzing: 'AI Analyzing...'
  },
  stats: {
    happyCustomers: 'Happy Customers',
    satisfactionRate: 'Satisfaction Rate',
    curatedProducts: 'Curated Products',
    aiSupport: 'AI Support'
  },
  features: {
    title: 'Why Choose Our Platform?',
    subtitle: 'We combine cutting-edge AI technology with dermatological expertise to deliver personalized skincare solutions.',
    aiPowered: {
      title: 'AI-Powered Analysis',
      description: 'Advanced algorithms analyze your skin type, concerns, and goals to provide personalized recommendations.'
    },
    safeEffective: {
      title: 'Safe & Effective',
      description: 'All products are dermatologist-tested and cruelty-free, ensuring the best for your skin.'
    },
    communityDriven: {
      title: 'Community Driven',
      description: 'Join thousands of users sharing their skincare journeys and product experiences.'
    }
  },
  testimonials: {
    title: 'What Our Users Say',
    subtitle: "Join thousands of satisfied customers who've transformed their skin.",
    sarah: {
      name: 'Sarah Johnson',
      role: 'Skincare Enthusiast',
      content: 'This platform completely transformed my skincare routine. The AI recommendations are spot-on!'
    },
    michael: {
      name: 'Michael Chen',
      role: 'Dermatologist',
      content: 'As a dermatologist, I appreciate how this platform combines science with personalization.'
    },
    emma: {
      name: 'Emma Davis',
      role: 'Beauty Blogger',
      content: 'The quiz helped me discover products I never knew I needed. My skin has never looked better!'
    }
  },
  cta: {
    title: 'Ready to Transform Your Skin?',
    description: 'Take our comprehensive skin quiz and discover your personalized skincare routine in just 5 minutes.',
    startJourney: 'Start Your Journey'
  }
};

const Home = () => {
  const { isAuthenticated, loading } = useAuth();
  const [reviews, setReviews] = useState([]);
  const [statsState, setStatsState] = useState({ total: 0, average_rating: 0 });
  const [newReview, setNewReview] = useState({ rating: 5, title: '', content: '' });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const [listRes, statsRes] = await Promise.all([
          reviewsAPI.list({ limit: 6 }),
          reviewsAPI.stats()
        ]);
        setReviews(listRes.data || listRes || []);
        setStatsState(statsRes.data || statsRes || { total: 0, average_rating: 0 });
      } catch (e) {
        // ignore on homepage if fails
      }
    })();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen gradient-bg flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-brand-coffee border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-brand-coffee">Loading...</p>
        </div>
      </div>
    );
  }

  const features = [
    {
      icon: Brain,
      title: translations.features.aiPowered.title,
      description: translations.features.aiPowered.description,
      color: 'from-zerelle-coffee to-zerelle-coffee-dark'
    },
    {
      icon: Shield,
      title: translations.features.safeEffective.title,
      description: translations.features.safeEffective.description,
      color: 'from-zerelle-tortilla to-zerelle-tortilla-dark'
    },
    {
      icon: Users,
      title: translations.features.communityDriven.title,
      description: translations.features.communityDriven.description,
      color: 'from-zerelle-coffee-light to-zerelle-coffee'
    }
  ];

  const testimonials = [
    {
      name: translations.testimonials.sarah.name,
      role: translations.testimonials.sarah.role,
      content: translations.testimonials.sarah.content,
      rating: 5,
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face'
    },
    {
      name: translations.testimonials.michael.name,
      role: translations.testimonials.michael.role,
      content: translations.testimonials.michael.content,
      rating: 5,
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face'
    },
    {
      name: translations.testimonials.emma.name,
      role: translations.testimonials.emma.role,
      content: translations.testimonials.emma.content,
      rating: 5,
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face'
    }
  ];

  const stats = [
    { number: '50K+', label: translations.stats.happyCustomers, icon: Heart },
    { number: '95%', label: translations.stats.satisfactionRate, icon: Star },
    { number: '500+', label: translations.stats.curatedProducts, icon: Sparkles },
    { number: '24/7', label: translations.stats.aiSupport, icon: Zap }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-zerelle-tortilla-50 via-zerelle-tortilla to-zerelle-tortilla-light">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 lg:py-32">
        <div className="absolute inset-0 bg-gradient-to-br from-zerelle-coffee/5 to-transparent"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="relative z-10"
            >
              <div className="inline-flex items-center px-4 py-2 bg-zerelle-coffee/10 rounded-full mb-6">
                <Sparkles className="h-4 w-4 text-zerelle-coffee mr-2" />
                <span className="text-sm font-medium text-zerelle-coffee">AI-Powered Skincare</span>
              </div>
              <h1 className="text-4xl lg:text-6xl font-display font-bold text-zerelle-coffee-900 mb-6 leading-tight">
                {translations.hero.title}
                <span className="block text-zerelle-coffee bg-gradient-to-r from-zerelle-coffee to-zerelle-coffee-dark bg-clip-text text-transparent">
                  {translations.hero.subtitle}
                </span>
              </h1>
              <p className="text-xl text-zerelle-coffee-700 mb-8 leading-relaxed">
                {translations.hero.description}
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                {isAuthenticated ? (
                  <Link to="/dashboard" className="btn-primary text-lg px-8 py-4 shadow-coffee-lg hover:shadow-coffee-xl transform hover:-translate-y-1 transition-all duration-300">
                    {translations.hero.goToDashboard}
                  </Link>
                ) : (
                  <div className="flex flex-col sm:flex-row gap-4">
                    <Link to="/quiz" className="btn-primary text-lg px-8 py-4 shadow-coffee-lg hover:shadow-coffee-xl transform hover:-translate-y-1 transition-all duration-300">
                      {translations.hero.takeSkinQuiz}
                    </Link>
                    <Link to="/enhanced-quiz" className="btn-secondary text-lg px-8 py-4 border-2 border-zerelle-coffee hover:bg-zerelle-coffee hover:text-white transform hover:-translate-y-1 transition-all duration-300">
                      {translations.hero.enhancedQuiz}
                    </Link>
                  </div>
                )}
                <Link to="/products" className="btn-outline text-lg px-8 py-4 hover:bg-zerelle-coffee hover:text-white transform hover:-translate-y-1 transition-all duration-300">
                  {translations.hero.browseProducts}
                </Link>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="relative z-10">
                <div className="relative">
                  <img
                    src={heroImg}
                    alt="Zerelle hero"
                    className="rounded-3xl shadow-2xl border-4 border-zerelle-tortilla"
                  />
                  <div className="absolute -top-4 -right-4 bg-gradient-to-r from-zerelle-coffee to-zerelle-coffee-dark text-white rounded-2xl shadow-lg p-4 animate-float">
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                      <span className="text-sm font-medium">{translations.hero.aiAnalyzing}</span>
                    </div>
                  </div>
                  <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-coffee-lg p-6 border border-zerelle-tortilla">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-zerelle-coffee mb-1">95%</div>
                      <div className="text-sm text-zerelle-coffee-600">Match Rate</div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white/80 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center group"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-zerelle-tortilla to-zerelle-tortilla-light rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  <stat.icon className="h-8 w-8 text-zerelle-coffee" />
                </div>
                <div className="text-3xl md:text-4xl font-bold text-zerelle-coffee mb-2">
                  {stat.number}
                </div>
                <div className="text-zerelle-coffee-600 font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl lg:text-4xl font-display font-bold text-zerelle-coffee-900 mb-4">
              {translations.features.title}
            </h2>
            <p className="text-xl text-zerelle-coffee-700 max-w-3xl mx-auto">
              {translations.features.subtitle}
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="group"
              >
                <div className="card hover:shadow-coffee-xl transform hover:-translate-y-2 transition-all duration-300 border-2 border-zerelle-tortilla hover:border-zerelle-coffee">
                  <div className={`w-20 h-20 bg-gradient-to-br ${feature.color} rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <feature.icon className="h-10 w-10 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-zerelle-coffee-900 mb-4">
                    {feature.title}
                  </h3>
                  <p className="text-zerelle-coffee-700 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews Section (User-submitted) */}
      <section className="py-20 bg-white/80 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl lg:text-4xl font-display font-bold text-zerelle-coffee-900 mb-2">
              What our community says
            </h2>
            <p className="text-zerelle-coffee-700">
              {statsState.total} reviews • Average {statsState.average_rating}/5
            </p>
          </motion.div>

          {/* Create Review (Authenticated users) */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start mb-12">
            <div className="lg:col-span-2">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {reviews.map((r, idx) => (
                  <motion.div
                    key={r.id || idx}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.05 }}
                    className="card border-2 border-zerelle-tortilla hover:border-zerelle-coffee"
                  >
                    <div className="flex items-center mb-2">
                      {[...Array(r.rating || 0)].map((_, i) => (
                        <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                      ))}
                    </div>
                    <div className="text-zerelle-coffee-900 font-semibold">
                      {r.title || 'Untitled review'}
                    </div>
                    <p className="text-zerelle-coffee-700 mt-2">{r.content}</p>
                    <div className="text-xs text-zerelle-coffee-600 mt-3">
                      — {r.user_name} • {new Date(r.created_at).toLocaleDateString()}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
            <div className="lg:col-span-1">
              <div className="card border-2 border-zerelle-tortilla">
                <h3 className="text-xl font-semibold text-zerelle-coffee mb-4">Share your experience</h3>
                {isAuthenticated ? (
                  <form onSubmit={async (e) => {
                    e.preventDefault();
                    if (!newReview.content || newReview.content.trim().length < 10) {
                      toast.error('Please write at least 10 characters.');
                      return;
                    }
                    setSubmitting(true);
                    try {
                      const res = await reviewsAPI.create(newReview);
                      const data = res.data || res;
                      setReviews((prev) => [data, ...prev].slice(0, 6));
                      setNewReview({ rating: 5, title: '', content: '' });
                      // Refresh stats quietly
                      reviewsAPI.stats().then((s) => setStatsState(s.data || s));
                      toast.success('Thanks for your review!');
                    } catch (err) {
                      toast.error(err?.response?.data?.detail || 'Failed to submit review');
                    } finally {
                      setSubmitting(false);
                    }
                  }}>
                    <label className="block text-sm text-zerelle-coffee mb-2">Rating</label>
                    <div className="flex items-center mb-3">
                      {[1,2,3,4,5].map((n) => (
                        <button
                          key={n}
                          type="button"
                          aria-label={`Set rating ${n}`}
                          onClick={() => setNewReview((p) => ({ ...p, rating: n }))}
                          className="mr-1"
                        >
                          <Star className={`h-6 w-6 ${newReview.rating >= n ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} />
                        </button>
                      ))}
                    </div>
                    <label className="block text-sm text-zerelle-coffee mb-2">Title (optional)</label>
                    <input
                      type="text"
                      value={newReview.title}
                      onChange={(e) => setNewReview((p) => ({ ...p, title: e.target.value }))}
                      className="w-full border border-zerelle-tortilla rounded-lg p-2 mb-3"
                      maxLength={120}
                      placeholder="Great experience!"
                    />
                    <label className="block text-sm text-zerelle-coffee mb-2">Review</label>
                    <textarea
                      value={newReview.content}
                      onChange={(e) => setNewReview((p) => ({ ...p, content: e.target.value }))}
                      className="w-full border border-zerelle-tortilla rounded-lg p-2 mb-3"
                      placeholder="Share how the platform helped your skincare journey..."
                      rows={4}
                      maxLength={2000}
                    />
                    <button
                      type="submit"
                      disabled={submitting}
                      className="btn-primary w-full"
                    >
                      {submitting ? 'Submitting...' : 'Submit Review'}
                    </button>
                  </form>
                ) : (
                  <div className="text-sm text-zerelle-coffee-700">
                    Please <Link className="text-zerelle-coffee underline" to="/login">sign in</Link> to share a review.
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-white/80 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl lg:text-4xl font-display font-bold text-zerelle-coffee-900 mb-4">
              {translations.testimonials.title}
            </h2>
            <p className="text-xl text-zerelle-coffee-700">
              {translations.testimonials.subtitle}
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="group"
              >
                <div className="card hover:shadow-coffee-xl transform hover:-translate-y-2 transition-all duration-300 border-2 border-zerelle-tortilla hover:border-zerelle-coffee">
                  <div className="flex items-center mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  <p className="text-zerelle-coffee-700 mb-6 leading-relaxed italic">
                    "{testimonial.content}"
                  </p>
                  <div className="flex items-center space-x-3">
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-12 h-12 rounded-full object-cover border-2 border-zerelle-tortilla"
                    />
                    <div>
                      <div className="font-semibold text-zerelle-coffee-900">
                        {testimonial.name}
                      </div>
                      <div className="text-sm text-zerelle-coffee-600">
                        {testimonial.role}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-zerelle-coffee/10 to-zerelle-tortilla/10 rounded-3xl -z-10"></div>
            <div className="relative p-12">
              <h2 className="text-3xl lg:text-4xl font-display font-bold text-zerelle-coffee-900 mb-6">
                {translations.cta.title}
              </h2>
              <p className="text-xl text-zerelle-coffee-700 mb-8">
                {translations.cta.description}
              </p>
              <Link to="/quiz" className="btn-primary text-lg px-8 py-4 inline-flex items-center space-x-2 shadow-coffee-lg hover:shadow-coffee-xl transform hover:-translate-y-1 transition-all duration-300">
                <span>{translations.cta.startJourney}</span>
                <ArrowRight className="h-5 w-5" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;