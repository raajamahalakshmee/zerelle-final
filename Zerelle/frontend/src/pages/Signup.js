import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { Eye, EyeOff, Mail, Lock, User, Sparkles } from 'lucide-react';
import { useAuth } from '../utils/AuthContext';
import toast from 'react-hot-toast';

// Translation object for internationalization
const translations = {
  header: {
    joinPlatform: 'Join Our Platform',
    createAccount: 'Create your account and start your skincare journey'
  },
  form: {
    fullName: 'Full Name',
    emailAddress: 'Email Address',
    password: 'Password',
    confirmPassword: 'Confirm Password',
    enterFullName: 'Enter your full name',
    enterEmail: 'Enter your email',
    createPassword: 'Create a password',
    confirmYourPassword: 'Confirm your password',
    createAccount: 'Create Account',
    creatingAccount: 'Creating account...'
  },
  validation: {
    nameRequired: 'Name is required',
    nameMinLength: 'Name must be at least 2 characters',
    emailRequired: 'Email is required',
    invalidEmail: 'Invalid email address',
    passwordRequired: 'Password is required',
    passwordMinLength: 'Password must be at least 8 characters',
    confirmPasswordRequired: 'Please confirm your password',
    passwordsDoNotMatch: 'Passwords do not match',
    termsRequired: 'You must accept the terms and conditions'
  },
  passwordStrength: {
    veryWeak: 'Very Weak',
    weak: 'Weak',
    fair: 'Fair',
    good: 'Good',
    strong: 'Strong',
    veryStrong: 'Very Strong'
  },
  terms: {
    agreeToTerms: 'I agree to the',
    termsOfService: 'Terms of Service',
    and: 'and',
    privacyPolicy: 'Privacy Policy'
  },
  social: {
    orSignUpWith: 'Or sign up with',
    google: 'Google',
    facebook: 'Facebook'
  },
  login: {
    alreadyHaveAccount: 'Already have an account?',
    signInHere: 'Sign in here'
  },
  messages: {
    accountCreated: 'Account created successfully!',
    signupFailed: 'Signup failed',
    unexpectedError: 'An unexpected error occurred',
    passwordsDoNotMatch: 'Passwords do not match'
  }
};

const Signup = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { signup, loginWithGoogle } = useAuth();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();

  const password = watch('password', '');

  // Password strength checker
  const getPasswordStrength = (password) => {
    if (!password) return { score: 0, label: '', color: '' };
    
    let score = 0;
    if (password.length >= 8) score++;
    if (/[a-z]/.test(password)) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;

    const strengthMap = {
      0: { label: translations.passwordStrength.veryWeak, color: 'text-red-500' },
      1: { label: translations.passwordStrength.weak, color: 'text-red-400' },
      2: { label: translations.passwordStrength.fair, color: 'text-yellow-500' },
      3: { label: translations.passwordStrength.good, color: 'text-yellow-400' },
      4: { label: translations.passwordStrength.strong, color: 'text-green-500' },
      5: { label: translations.passwordStrength.veryStrong, color: 'text-green-400' },
    };

    return { score, ...strengthMap[score] };
  };

  const passwordStrength = getPasswordStrength(password);

  const onSubmit = async (data) => {
    if (data.password !== data.confirmPassword) {
      toast.error(translations.messages.passwordsDoNotMatch);
      return;
    }

    setIsLoading(true);
    try {
      const result = await signup({
        name: data.name,
        email: data.email,
        password: data.password,
      });
      
      if (result.success) {
        toast.success(translations.messages.accountCreated);
        navigate('/dashboard');
      } else {
        toast.error(result.error || translations.messages.signupFailed);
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
            <div className="w-16 h-16 bg-brand-coffee rounded-full flex items-center justify-center">
              <Sparkles className="h-8 w-8 text-white" />
            </div>
          </motion.div>
          <h2 className="mt-6 text-3xl font-serif font-bold text-brand-coffee">
            {translations.header.joinPlatform}
          </h2>
          <p className="mt-2 text-brand-coffee-light">
            {translations.header.createAccount}
          </p>
        </div>

        {/* Signup Form */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="card"
        >
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {/* Name Field */}
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-brand-coffee mb-2">
                {translations.form.fullName}
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <User className="h-5 w-5 text-brand-coffee-light" />
                </div>
                <input
                  id="name"
                  type="text"
                  {...register('name', {
                    required: translations.validation.nameRequired,
                    minLength: {
                      value: 2,
                      message: translations.validation.nameMinLength,
                    },
                  })}
                  className={`input-field pl-10 ${
                    errors.name ? 'border-red-500 focus:ring-red-500' : ''
                  }`}
                  placeholder={translations.form.enterFullName}
                />
              </div>
              {errors.name && (
                <motion.p
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-1 text-sm text-red-500"
                >
                  {errors.name.message}
                </motion.p>
              )}
            </div>

            {/* Email Field */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-brand-coffee mb-2">
                {translations.form.emailAddress}
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Mail className="h-5 w-5 text-brand-coffee-light" />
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
              <label htmlFor="password" className="block text-sm font-medium text-brand-coffee mb-2">
                {translations.form.password}
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-brand-coffee-light" />
                </div>
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  {...register('password', {
                    required: translations.validation.passwordRequired,
                    minLength: {
                      value: 8,
                      message: translations.validation.passwordMinLength,
                    },
                  })}
                  className={`input-field pl-10 pr-10 ${
                    errors.password ? 'border-red-500 focus:ring-red-500' : ''
                  }`}
                  placeholder={translations.form.createPassword}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center"
                >
                  {showPassword ? (
                    <EyeOff className="h-5 w-5 text-brand-coffee-light hover:text-brand-coffee" />
                  ) : (
                    <Eye className="h-5 w-5 text-brand-coffee-light hover:text-brand-coffee" />
                  )}
                </button>
              </div>
              
              {/* Password Strength Indicator */}
              {password && (
                <div className="mt-2">
                  <div className="flex items-center space-x-2 mb-1">
                    <div className="flex space-x-1">
                      {[1, 2, 3, 4, 5].map((level) => (
                        <div
                          key={level}
                          className={`h-1 flex-1 rounded-full ${
                            level <= passwordStrength.score
                              ? passwordStrength.color.replace('text-', 'bg-')
                              : 'bg-gray-200'
                          }`}
                        />
                      ))}
                    </div>
                    <span className={`text-xs ${passwordStrength.color}`}>
                      {passwordStrength.label}
                    </span>
                  </div>
                </div>
              )}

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

            {/* Confirm Password Field */}
            <div>
              <label htmlFor="confirmPassword" className="block text-sm font-medium text-brand-coffee mb-2">
                {translations.form.confirmPassword}
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-brand-coffee-light" />
                </div>
                <input
                  id="confirmPassword"
                  type={showConfirmPassword ? 'text' : 'password'}
                  {...register('confirmPassword', {
                    required: translations.validation.confirmPasswordRequired,
                    validate: (value) => value === password || translations.validation.passwordsDoNotMatch,
                  })}
                  className={`input-field pl-10 pr-10 ${
                    errors.confirmPassword ? 'border-red-500 focus:ring-red-500' : ''
                  }`}
                  placeholder={translations.form.confirmYourPassword}
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center"
                >
                  {showConfirmPassword ? (
                    <EyeOff className="h-5 w-5 text-brand-coffee-light hover:text-brand-coffee" />
                  ) : (
                    <Eye className="h-5 w-5 text-brand-coffee-light hover:text-brand-coffee" />
                  )}
                </button>
              </div>
              {errors.confirmPassword && (
                <motion.p
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-1 text-sm text-red-500"
                >
                  {errors.confirmPassword.message}
                </motion.p>
              )}
            </div>

            {/* Terms and Conditions */}
            <div className="flex items-start">
              <input
                id="terms"
                type="checkbox"
                {...register('terms', {
                  required: translations.validation.termsRequired,
                })}
                className="h-4 w-4 text-brand-coffee focus:ring-brand-coffee border-brand-tortilla-dark rounded mt-1"
              />
              <label htmlFor="terms" className="ml-2 block text-sm text-brand-coffee-light">
                {translations.terms.agreeToTerms}{' '}
                <Link
                  to="/terms"
                  className="text-brand-coffee hover:text-brand-coffee-light transition-colors"
                >
                  {translations.terms.termsOfService}
                </Link>{' '}
                {translations.terms.and}{' '}
                <Link
                  to="/privacy"
                  className="text-brand-coffee hover:text-brand-coffee-light transition-colors"
                >
                  {translations.terms.privacyPolicy}
                </Link>
              </label>
            </div>
            {errors.terms && (
              <motion.p
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-sm text-red-500"
              >
                {errors.terms.message}
              </motion.p>
            )}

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
                  <span>{translations.form.creatingAccount}</span>
                </div>
              ) : (
                translations.form.createAccount
              )}
            </motion.button>
          </form>

          {/* Divider */}
          <div className="mt-6">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-brand-tortilla-dark"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white text-brand-coffee-light">{translations.social.orSignUpWith}</span>
              </div>
            </div>

            {/* Social Signup Buttons */}
            <div className="mt-6 grid grid-cols-2 gap-3">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full btn-secondary py-2 text-sm"
                onClick={async () => {
                  const res = await loginWithGoogle();
                  if (res.success) {
                    toast.success('Signed in with Google');
                    navigate('/dashboard');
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

        {/* Login Link */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-center"
        >
          <p className="text-brand-coffee-light">
            {translations.login.alreadyHaveAccount}{' '}
            <Link
              to="/login"
              className="font-medium text-brand-coffee hover:text-brand-coffee-light transition-colors"
            >
              {translations.login.signInHere}
            </Link>
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Signup;