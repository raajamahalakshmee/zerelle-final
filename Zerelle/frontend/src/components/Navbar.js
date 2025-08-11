import { AnimatePresence, motion } from 'framer-motion';
import { Menu, User, X } from 'lucide-react';
import { useState } from 'react';
import toast from 'react-hot-toast';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../utils/AuthContext';

// Translation object for internationalization
const t = {
  brand: 'Zerelle',
  home: 'Home',
  skinQuiz: 'Skin Quiz',
  enhancedQuiz: 'Enhanced Quiz',
  aiAnalyzer: 'AI Analyzer',
  dashboard: 'Dashboard',
  profile: 'Profile',
  logout: 'Logout',
  login: 'Login',
  signUp: 'Sign Up',
  loggedOutSuccess: 'Logged out successfully'
};

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    toast.success(t.loggedOutSuccess);
    navigate('/');
  };

  const navItems = [
    { name: t.home, path: '/' },
    { name: t.skinQuiz, path: '/quiz' },
    { name: t.enhancedQuiz, path: '/enhanced-quiz' },
    { name: t.aiAnalyzer, path: '/ai-analyzer' },
    ...(isAuthenticated ? [{ name: t.dashboard, path: '/dashboard' }] : []),
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="bg-white shadow-sm border-b border-zerelle-tortilla sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex items-center space-x-2"
            >
              <span className="text-2xl font-serif font-semibold text-zerelle-coffee">
                {t.brand}
              </span>
            </motion.div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className={`relative px-3 py-2 text-sm font-medium transition-colors duration-200 ${
                  isActive(item.path)
                    ? 'text-zerelle-coffee'
                    : 'text-zerelle-coffee-light hover:text-zerelle-coffee'
                }`}
              >
                {item.name}
                {isActive(item.path) && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-zerelle-coffee"
                    initial={false}
                  />
                )}
              </Link>
            ))}
          </div>

          {/* Desktop Auth Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            {isAuthenticated ? (
              <div className="flex items-center space-x-4">
                <Link to="/dashboard" className="flex items-center space-x-2 text-zerelle-coffee hover:text-zerelle-coffee-light transition-colors">
                  <User className="h-5 w-5" />
                  <span className="text-sm font-medium">{user?.name || t.profile}</span>
                </Link>
                <button
                  onClick={handleLogout}
                  className="btn-secondary text-sm"
                >
                  {t.logout}
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-4">
                <Link to="/login" className="text-zerelle-coffee hover:text-zerelle-coffee-light transition-colors">
                  {t.login}
                </Link>
                <Link to="/signup" className="btn-primary text-sm">
                  {t.signUp}
                </Link>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-zerelle-coffee hover:text-zerelle-coffee-light transition-colors"
            >
              {isMobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-zerelle-tortilla"
          >
            <div className="px-4 py-4 space-y-4">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  to={item.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`block px-3 py-2 text-base font-medium rounded-lg transition-colors ${
                    isActive(item.path)
                      ? 'bg-zerelle-tortilla text-zerelle-coffee'
                      : 'text-zerelle-coffee-light hover:bg-zerelle-tortilla-light hover:text-zerelle-coffee'
                  }`}
                >
                  {item.name}
                </Link>
              ))}
              
              <div className="pt-4 border-t border-zerelle-tortilla">
                {isAuthenticated ? (
                  <div className="space-y-3">
                    <div className="flex items-center space-x-2 px-3 py-2">
                      <User className="h-5 w-5 text-zerelle-coffee" />
                      <span className="text-sm font-medium text-zerelle-coffee">
                        {user?.name || t.profile}
                      </span>
                    </div>
                    <button
                      onClick={() => {
                        handleLogout();
                        setIsMobileMenuOpen(false);
                      }}
                      className="w-full btn-secondary text-sm"
                    >
                      {t.logout}
                    </button>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <Link
                      to="/login"
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="block px-3 py-2 text-base font-medium text-zerelle-coffee hover:bg-zerelle-tortilla-light rounded-lg transition-colors"
                    >
                      {t.login}
                    </Link>
                    <Link
                      to="/signup"
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="block btn-primary text-center"
                    >
                      {t.signUp}
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;