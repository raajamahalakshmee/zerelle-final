import { AnimatePresence } from 'framer-motion';
import React, { Suspense, useEffect, useState } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';

// Components
import AIAssistant from './components/AIAssistant';
import AISkinAnalyzer from './components/AISkinAnalyzer';
import Footer from './components/Footer';
import LoadingSpinner from './components/LoadingSpinner';
import Navbar from './components/Navbar';

// Lazy load pages for code splitting
const Dashboard = React.lazy(() => import('./pages/Dashboard'));
const EnhancedSkinQuiz = React.lazy(() => import('./pages/EnhancedSkinQuiz'));
const Home = React.lazy(() => import('./pages/Home'));
const Login = React.lazy(() => import('./pages/Login'));


const Signup = React.lazy(() => import('./pages/Signup'));
const SkinQuiz = React.lazy(() => import('./pages/SkinQuiz'));

// Context
import { AuthProvider, useAuth } from './utils/AuthContext';
import { preferencesAPI } from './utils/api';

// Translation object for internationalization
const t = {
  brandName: 'Zerelle',
  loadingSkincareJourney: 'Loading your skincare journey...'
};

// Wrapper component to access auth context
function AppContent() {
  const [isAIOpen, setIsAIOpen] = useState(false);
  const [userProfile, setUserProfile] = useState(null);
  const { user, isAuthenticated } = useAuth();

  // Fetch user preferences when authenticated
  useEffect(() => {
    if (isAuthenticated && user) {
      fetchUserProfile();
    } else {
      setUserProfile(null);
    }
  }, [isAuthenticated, user?.id]); // Only depend on user ID to prevent unnecessary re-renders

  const fetchUserProfile = async () => {
    try {
      const response = await preferencesAPI.getPreferences();
      if (response.data) {
        setUserProfile(response.data);
        // Also save to localStorage for persistence
        localStorage.setItem('userProfile', JSON.stringify(response.data));
      }
    } catch (error) {
      console.error('Error fetching user profile:', error);
      // Try to get from localStorage as fallback
      const storedProfile = localStorage.getItem('userProfile');
      if (storedProfile) {
        try {
          setUserProfile(JSON.parse(storedProfile));
        } catch (parseError) {
          console.error('Error parsing stored profile:', parseError);
        }
      }
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <AnimatePresence mode="wait">
          <Suspense fallback={<LoadingSpinner />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
              <Route path="/dashboard" element={<Dashboard />} />

              <Route path="/quiz" element={<SkinQuiz />} />
              <Route path="/enhanced-quiz" element={<EnhancedSkinQuiz />} />
              <Route path="/ai-analyzer" element={<AISkinAnalyzer />} />

              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>
        </AnimatePresence>
      </main>
      <Footer />
      
      {/* AI Assistant - Available on all pages */}
      <AIAssistant
        userProfile={userProfile}
        isOpen={isAIOpen}
        onToggle={() => setIsAIOpen(!isAIOpen)}
      />
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;
