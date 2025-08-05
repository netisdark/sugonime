import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger' | 'success';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  fullWidth?: boolean;
  neonEffect?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({
    className,
    variant = 'primary',
    size = 'md',
    isLoading = false,
    leftIcon,
    rightIcon,
    fullWidth = false,
    neonEffect = false,
    children,
    disabled,
    ...props
  }, ref) => {
    const baseClasses = cn(
      'inline-flex items-center justify-center font-semibold rounded-lg transition-all duration-300',
      'focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-dark-900',
      'disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none',
      {
        'w-full': fullWidth,
        'cursor-not-allowed': disabled || isLoading,
      }
    );

    const variantClasses = {
      primary: cn(
        'bg-gradient-to-r from-neon-pink to-neon-cyan text-white',
        'hover:shadow-neon hover:scale-105 focus:ring-neon-cyan',
        neonEffect && 'animate-pulse-neon'
      ),
      secondary: cn(
        'bg-dark-700 text-white border border-neon-cyan',
        'hover:bg-neon-cyan hover:text-dark-900 focus:ring-neon-cyan'
      ),
      ghost: cn(
        'text-neon-cyan border border-transparent',
        'hover:border-neon-cyan hover:bg-neon-cyan hover:bg-opacity-10 focus:ring-neon-cyan'
      ),
      danger: cn(
        'bg-gradient-to-r from-red-500 to-red-600 text-white',
        'hover:from-red-600 hover:to-red-700 hover:scale-105 focus:ring-red-500'
      ),
      success: cn(
        'bg-gradient-to-r from-neon-green to-emerald-500 text-white',
        'hover:shadow-neon hover:scale-105 focus:ring-neon-green'
      ),
    };

    const sizeClasses = {
      sm: 'px-3 py-2 text-sm',
      md: 'px-4 py-2.5 text-base',
      lg: 'px-6 py-3 text-lg',
      xl: 'px-8 py-4 text-xl',
    };

    return (
      <motion.button
        ref={ref}
        className={cn(
          baseClasses,
          variantClasses[variant],
          sizeClasses[size],
          className
        )}
        disabled={disabled || isLoading}
        whileHover={{ scale: disabled || isLoading ? 1 : 1.02 }}
        whileTap={{ scale: disabled || isLoading ? 1 : 0.98 }}
        {...props}
      >
        {isLoading ? (
          <>
            <div className="loading-dots mr-2">
              <div style={{ '--i': 0 } as React.CSSProperties}></div>
              <div style={{ '--i': 1 } as React.CSSProperties}></div>
              <div style={{ '--i': 2 } as React.CSSProperties}></div>
            </div>
            Loading...
          </>
        ) : (
          <>
            {leftIcon && <span className="mr-2">{leftIcon}</span>}
            {children}
            {rightIcon && <span className="ml-2">{rightIcon}</span>}
          </>
        )}
      </motion.button>
    );
  }
);

Button.displayName = 'Button';

export default Button;

