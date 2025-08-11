import React from 'react';
import { motion } from 'framer-motion';

const Card = React.forwardRef(({
  children,
  variant = 'default',
  hover = true,
  className = '',
  onClick,
  ...props
}, ref) => {
  const baseClasses = 'bg-white rounded-xl border border-zerelle-tortilla transition-all duration-300';
  
  const variants = {
    default: 'shadow-coffee hover:shadow-coffee-lg',
    elevated: 'shadow-coffee-lg hover:shadow-coffee-xl',
    outlined: 'border-2 border-zerelle-coffee',
    filled: 'bg-zerelle-tortilla-50 border-zerelle-tortilla-dark',
    interactive: 'cursor-pointer hover:border-zerelle-coffee hover:shadow-coffee-lg'
  };
  
  const hoverClasses = hover ? 'hover:-translate-y-1' : '';
  const variantClasses = variants[variant];
  
  const classes = `${baseClasses} ${variantClasses} ${hoverClasses} ${className}`.trim();

  const Component = onClick ? motion.button : motion.div;
  const componentProps = onClick ? { onClick } : {};

  return (
    <Component
      ref={ref}
      className={classes}
      whileHover={hover && onClick ? { scale: 1.02 } : {}}
      whileTap={onClick ? { scale: 0.98 } : {}}
      {...componentProps}
      {...props}
    >
      {children}
    </Component>
  );
});

Card.displayName = 'Card';

const CardHeader = React.forwardRef(({ children, className = '', ...props }, ref) => (
  <div
    ref={ref}
    className={`p-6 pb-4 border-b border-zerelle-tortilla ${className}`}
    {...props}
  >
    {children}
  </div>
));

CardHeader.displayName = 'CardHeader';

const CardTitle = React.forwardRef(({ children, className = '', ...props }, ref) => (
  <h3
    ref={ref}
    className={`text-xl font-semibold text-zerelle-coffee-900 ${className}`}
    {...props}
  >
    {children}
  </h3>
));

CardTitle.displayName = 'CardTitle';

const CardDescription = React.forwardRef(({ children, className = '', ...props }, ref) => (
  <p
    ref={ref}
    className={`text-zerelle-coffee-700 ${className}`}
    {...props}
  >
    {children}
  </p>
));

CardDescription.displayName = 'CardDescription';

const CardContent = React.forwardRef(({ children, className = '', ...props }, ref) => (
  <div
    ref={ref}
    className={`p-6 ${className}`}
    {...props}
  >
    {children}
  </div>
));

CardContent.displayName = 'CardContent';

const CardFooter = React.forwardRef(({ children, className = '', ...props }, ref) => (
  <div
    ref={ref}
    className={`p-6 pt-4 border-t border-zerelle-tortilla ${className}`}
    {...props}
  >
    {children}
  </div>
));

CardFooter.displayName = 'CardFooter';

export { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter };
