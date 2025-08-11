import { motion } from 'framer-motion';
import React from 'react';

const LoadingSpinner = ({ size = 'md', text = 'Loading...', showSkeleton = false }) => {
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-8 h-8',
    lg: 'w-12 h-12',
    xl: 'w-16 h-16'
  };

  const skeletonVariants = {
    initial: { opacity: 0.3 },
    animate: { opacity: 1 },
    exit: { opacity: 0.3 }
  };

  if (showSkeleton) {
    return (
      <div className="w-full space-y-3">
        <motion.div
          variants={skeletonVariants}
          initial="initial"
          animate="animate"
          exit="exit"
          transition={{ duration: 0.6, repeat: Infinity, repeatType: "reverse" }}
          className="h-4 bg-gray-200 rounded animate-pulse"
        />
        <motion.div
          variants={skeletonVariants}
          initial="initial"
          animate="animate"
          exit="exit"
          transition={{ duration: 0.6, repeat: Infinity, repeatType: "reverse", delay: 0.2 }}
          className="h-4 bg-gray-200 rounded animate-pulse w-5/6"
        />
        <motion.div
          variants={skeletonVariants}
          initial="initial"
          animate="animate"
          exit="exit"
          transition={{ duration: 0.6, repeat: Infinity, repeatType: "reverse", delay: 0.4 }}
          className="h-4 bg-gray-200 rounded animate-pulse w-4/6"
        />
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center p-8">
      <motion.div
        className={`${sizeClasses[size]} border-4 border-gray-200 border-t-zerelle-coffee rounded-full`}
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
      />
      {text && (
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-4 text-gray-600 text-sm font-medium"
        >
          {text}
        </motion.p>
      )}
    </div>
  );
};

export default LoadingSpinner;