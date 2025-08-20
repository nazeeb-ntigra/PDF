import React from 'react';
import '../../styles/designSystem.css';

// Progress Bar Component
interface ProgressBarProps {
  value: number;
  max?: number;
  className?: string;
  showLabel?: boolean;
  variant?: 'primary' | 'secondary' | 'success' | 'warning' | 'error';
  size?: 'sm' | 'md' | 'lg';
}

const variantClasses = {
  primary: 'bg-[#322266]',
  secondary: 'bg-[#5289BC]',
  success: 'bg-green-500',
  warning: 'bg-yellow-500',
  error: 'bg-red-500',
};

const sizeClasses = {
  sm: 'h-1',
  md: 'h-2',
  lg: 'h-3',
};

export const ProgressBar: React.FC<ProgressBarProps> = ({
  value,
  max = 100,
  className = '',
  showLabel = false,
  variant = 'primary',
  size = 'md'
}) => {
  const percentage = Math.min(Math.max((value / max) * 100, 0), 100);

  return (
    <div className={className}>
      <div className={`w-full bg-gray-200 rounded-full ${sizeClasses[size]}`}>
        <div
          className={`${sizeClasses[size]} rounded-full transition-all duration-300 ${variantClasses[variant]}`}
          style={{ width: `${percentage}%` }}
        ></div>
      </div>
      {showLabel && (
        <p className="text-xs text-gray-500 mt-1">{Math.round(percentage)}% complete</p>
      )}
    </div>
  );
};

// Spinner Component
interface SpinnerProps {
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  variant?: 'primary' | 'secondary' | 'white';
  className?: string;
}

const spinnerSizeClasses = {
  xs: 'h-3 w-3',
  sm: 'h-4 w-4',
  md: 'h-5 w-5',
  lg: 'h-6 w-6',
  xl: 'h-8 w-8',
};

const spinnerVariantClasses = {
  primary: 'text-[#322266]',
  secondary: 'text-[#5289BC]',
  white: 'text-white',
};

export const Spinner: React.FC<SpinnerProps> = ({
  size = 'md',
  variant = 'primary',
  className = ''
}) => {
  const classes = [
    spinnerSizeClasses[size],
    spinnerVariantClasses[variant],
    'animate-spin',
    className
  ].join(' ');

  return (
    <svg className={classes} fill="none" viewBox="0 0 24 24">
      <circle
        className="opacity-25"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="4"
      ></circle>
      <path
        className="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
      ></path>
    </svg>
  );
};

// Loading component with text
interface LoadingProps {
  text?: string;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'primary' | 'secondary' | 'white';
  className?: string;
}

export const Loading: React.FC<LoadingProps> = ({
  text = 'Loading...',
  size = 'md',
  variant = 'primary',
  className = ''
}) => {
  return (
    <div className={`flex items-center space-x-3 ${className}`}>
      <Spinner size={size} variant={variant} />
      <span className={`text-sm ${variant === 'white' ? 'text-white' : 'text-gray-600'}`}>
        {text}
      </span>
    </div>
  );
};

// Radial progress (like the pink bars in the design system)
interface RadialProgressProps {
  segments: Array<{
    value: number;
    color: string;
    className?: string;
  }>;
  className?: string;
}

export const RadialProgress: React.FC<RadialProgressProps> = ({
  segments,
  className = ''
}) => {
  return (
    <div className={`flex items-center space-x-2 ${className}`}>
      {segments.map((segment, index) => (
        <div
          key={index}
          className={`h-3 rounded-full ${segment.className || ''}`}
          style={{ 
            backgroundColor: segment.color,
            width: `${segment.value}px`
          }}
        ></div>
      ))}
    </div>
  );
};

// Progress showcase component
export const ProgressShowcase: React.FC = () => {
  return (
    <div className="grid grid-cols-2 gap-6">
      <div className="border-2 border-dashed border-gray-300 rounded-lg p-6">
        <h4 className="text-sm font-medium text-gray-700 mb-4">Spinner</h4>
        <Loading text="Loading..." />
      </div>
      
      <div className="border-2 border-dashed border-gray-300 rounded-lg p-6">
        <h4 className="text-sm font-medium text-gray-700 mb-4">Progress Bar</h4>
        <ProgressBar value={65} showLabel />
      </div>
    </div>
  );
};

// Chart/Graph placeholder component as shown in design system
export const ChartPlaceholder: React.FC = () => {
  return (
    <div className="h-24 flex items-end justify-center">
      <svg width="300" height="80" viewBox="0 0 300 80" className="overflow-visible">
        <path 
          d="M20,60 Q60,20 100,40 T180,30 Q220,10 260,25" 
          stroke="#E83A6F" 
          strokeWidth="3" 
          fill="none"
          className="drop-shadow-sm"
        />
        <text x="280" y="30" className="text-xs fill-gray-400" textAnchor="end">Revenue</text>
      </svg>
    </div>
  );
}; 