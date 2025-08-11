import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { Eye, EyeOff, Mail, Lock, Sparkles } from 'lucide-react';
import { useAuth } from '../utils/AuthContext';
import toast from 'react-hot-toast';

// Translation object for internationalization
const translations = {
  header: {
    welcomeBack: 'Welcome Back',
    signInToAccount: 'Sign in to your account'
  },
  form: {
    emailAddress: 'Email Address',
    password: 'Password',
    enterEmail: 'Enter your email',
    enterPassword: 'Enter your password',
    rememberMe: 'Remember me',
    forgotPassword: 'Forgot password?',
    signIn: 'Sign In',
    signingIn: 'Signing in...'
  },
  validation: {
    emailRequired: 'Email is required',
    invalidEmail: 'Invalid email address',
    passwordRequired: 'Password is required',
    passwordMinLength: 'Password must be at least 6 characters'
  },
  social: {
    orContinueWith: 'Or continue with',
    google: 'Google',
    facebook: 'Facebook'
  },
  signup: {
    noAccount: "Don't have an account?",
    signUpHere: 'Sign up here'
  },
  messages: {
    welcomeBack: 'Welcome back!',
    loginFailed: 'Login failed',
    unexpectedError: 'An unexpected error occurred'
  }
};

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { login, loginWithGoogle } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const from = location.state?.from?.pathname || '/dashboard';

  const onSubmit = async (data) => {
    setIsLoading(true);
    try {
      const result = await login(data.email, data.password);
      if (result.success) {
        toast.success(translations.messages.welcomeBack);
        navigate(from, { replace: true });
      } else {
        toast.error(result.error || translations.messages.loginFailed);
      }
    } catch (error) {
      toast.error(translations.messages.unexpectedError);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen gradient-bg flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-md w-full space-y-8"
      >
        {/* Header */}
        <div className="text-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            className="flex justify-center"
          >
            <div className="w-16 h-16 bg-zerelle-coffee rounded-full flex items-center justify-center">
              <Sparkles className="h-8 w-8 text-white" />
            </div>
          </motion.div>
          <h2 className="mt-6 text-3xl font-serif font-bold text-zerelle-coffee">
            {translations.header.welcomeBack}
          </h2>
          <p className="mt-2 text-zerelle-coffee-light">
            {translations.header.signInToAccount}
          </p>
        </div>

        {/* Login Form */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="card"
        >
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {/* Email Field */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-zerelle-coffee mb-2">
                {translations.form.emailAddress}
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Mail className="h-5 w-5 text-zerelle-coffee-light" />
                </div>
                <input
                  id="email"
                  type="email"
                  {...register('email', {
                    required: translations.validation.emailRequired,
                    pattern: {
                      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                      message: translations.validation.invalidEmail,
                    },
                  })}
                  className={`input-field pl-10 ${
                    errors.email ? 'border-red-500 focus:ring-red-500' : ''
                  }`}
                  placeholder={translations.form.enterEmail}
                />
              </div>
              {errors.email && (
                <motion.p
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-1 text-sm text-red-500"
                >
                  {errors.email.message}
                </motion.p>
              )}
            </div>

            {/* Password Field */}
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-zerelle-coffee mb-2">
                {translations.form.password}
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-zerelle-coffee-light" />
                </div>
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  {...register('password', {
                    required: translations.validation.passwordRequired,
                    minLength: {
                      value: 6,
                      message: translations.validation.passwordMinLength,
                    },
                  })}
                  className={`input-field pl-10 pr-10 ${
                    errors.password ? 'border-red-500 focus:ring-red-500' : ''
                  }`}
                  placeholder={translations.form.enterPassword}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center"
                >
                  {showPassword ? (
                    <EyeOff className="h-5 w-5 text-zerelle-coffee-light hover:text-zerelle-coffee" />
                  ) : (
                    <Eye className="h-5 w-5 text-zerelle-coffee-light hover:text-zerelle-coffee" />
                  )}
                </button>
              </div>
              {errors.password && (
                <motion.p
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-1 text-sm text-red-500"
                >
                  {errors.password.message}
                </motion.p>
              )}
            </div>

            {/* Remember Me & Forgot Password */}
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <input
                  id="remember-me"
                  name="remember-me"
                  type="checkbox"
                  className="h-4 w-4 text-zerelle-coffee focus:ring-zerelle-coffee border-zerelle-tortilla-dark rounded"
                />
                <label htmlFor="remember-me" className="ml-2 block text-sm text-zerelle-coffee-light">
                  {translations.form.rememberMe}
                </label>
              </div>
              <Link
                to="/forgot-password"
                className="text-sm text-zerelle-coffee hover:text-zerelle-coffee-light transition-colors"
              >
                {translations.form.forgotPassword}
              </Link>
            </div>

            {/* Submit Button */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              disabled={isLoading}
              className="w-full btn-primary py-3 text-base font-medium disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <div className="flex items-center justify-center space-x-2">
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>{translations.form.signingIn}</span>
                </div>
              ) : (
                translations.form.signIn
              )}
            </motion.button>
          </form>

          {/* Divider */}
          <div className="mt-6">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-zerelle-tortilla-dark"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white text-zerelle-coffee-light">{translations.social.orContinueWith}</span>
              </div>
            </div>

            {/* Social Login Buttons */}
            <div className="mt-6 grid grid-cols-2 gap-3">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full btn-secondary py-2 text-sm"
                onClick={async () => {
                  const res = await loginWithGoogle();
                  if (res.success) {
                    toast.success('Signed in with Google');
                    navigate(from, { replace: true });
                  } else {
                    toast.error(res.error || 'Google sign-in failed');
                  }
                }}
              >
                {translations.social.google}
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full btn-secondary py-2 text-sm"
              >
                {translations.social.facebook}
              </motion.button>
            </div>
          </div>
        </motion.div>

        {/* Sign Up Link */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-center"
        >
          <p className="text-zerelle-coffee-light">
            {translations.signup.noAccount}{' '}
            <Link
              to="/signup"
              className="font-medium text-zerelle-coffee hover:text-zerelle-coffee-light transition-colors"
            >
              {translations.signup.signUpHere}
            </Link>
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Login;