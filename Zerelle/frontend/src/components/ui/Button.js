import React from 'react';
import { motion } from 'framer-motion';
import { Loader2 } from 'lucide-react';

const buttonVariants = {
  primary: 'bg-zerelle-coffee text-white hover:bg-zerelle-coffee-dark shadow-coffee hover:shadow-coffee-lg',
  secondary: 'bg-zerelle-tortilla text-zerelle-coffee-dark border-2 border-zerelle-coffee hover:bg-zerelle-coffee hover:text-white',
  outline: 'bg-transparent text-zerelle-coffee border-2 border-zerelle-coffee hover:bg-zerelle-coffee hover:text-white',
  ghost: 'bg-transparent text-zerelle-coffee hover:bg-zerelle-tortilla',
  danger: 'bg-semantic-error text-white hover:bg-semantic-error-dark',
  success: 'bg-semantic-success text-white hover:bg-semantic-success-dark',
  warning: 'bg-semantic-warning text-white hover:bg-semantic-warning-dark'
};

const buttonSizes = {
  sm: 'px-3 py-1.5 text-sm',
  md: 'px-4 py-2 text-sm',
  lg: 'px-6 py-3 text-base',
  xl: 'px-8 py-4 text-lg'
};

const Button = React.forwardRef(({
  children,
  variant = 'primary',
  size = 'md',
  disabled = false,
  loading = false,
  fullWidth = false,
  icon,
  iconPosition = 'left',
  className = '',
  onClick,
  type = 'button',
  ...props
}, ref) => {
  const baseClasses = 'inline-flex items-center justify-center font-medium rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-zerelle-coffee focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transform hover:-translate-y-0.5 active:translate-y-0';
  
  const variantClasses = buttonVariants[variant];
  const sizeClasses = buttonSizes[size];
  const widthClasses = fullWidth ? 'w-full' : '';
  
  const classes = `${baseClasses} ${variantClasses} ${sizeClasses} ${widthClasses} ${className}`.trim();

  const handleClick = (e) => {
    if (!disabled && !loading && onClick) {
      onClick(e);
    }
  };

  return (
    <motion.button
      ref={ref}
      type={type}
      disabled={disabled || loading}
      className={classes}
      onClick={handleClick}
      whileHover={!disabled && !loading ? { scale: 1.02 } : {}}
      whileTap={!disabled && !loading ? { scale: 0.98 } : {}}
      {...props}
    >
      {loading && (
        <Loader2 className="h-4 w-4 animate-spin mr-2" />
      )}
      
      {!loading && icon && iconPosition === 'left' && (
        <span className="mr-2">{icon}</span>
      )}
      
      {children}
      
      {!loading && icon && iconPosition === 'right' && (
        <span className="ml-2">{icon}</span>
      )}
    </motion.button>
  );
});

Button.displayName = 'Button';

export default Button;
