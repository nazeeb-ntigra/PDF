import React from 'react';
import '../../styles/designSystem.css';

export type IconName = 
  | 'search' | 'calendar' | 'chart-bar' | 'menu' | 'refresh' | 'close' | 'check' 
  | 'mail' | 'code' | 'document' | 'user' | 'clock';

export type IconVariant = 'default' | 'primary' | 'secondary' | 'success' | 'error';

export type IconSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

interface IconProps {
  name: IconName;
  variant?: IconVariant;
  size?: IconSize;
  className?: string;
  onClick?: () => void;
}

const sizeClasses = {
  xs: 'w-3 h-3',
  sm: 'w-4 h-4',
  md: 'w-5 h-5',
  lg: 'w-6 h-6',
  xl: 'w-8 h-8',
};

const variantClasses = {
  default: 'text-gray-400',
  primary: 'text-[#322266]',
  secondary: 'text-[#5289BC]',
  success: 'text-green-500',
  error: 'text-red-500',
};

const icons = {
  search: (
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
  ),
  calendar: (
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
  ),
  'chart-bar': (
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
  ),
  menu: (
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
  ),
  refresh: (
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
  ),
  close: (
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
  ),
  check: (
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
  ),
  mail: (
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
  ),
  code: (
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
  ),
  document: (
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
  ),
  user: (
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
  ),
  clock: (
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
  ),
};

export const Icon: React.FC<IconProps> = ({
  name,
  variant = 'default',
  size = 'md',
  className = '',
  onClick
}) => {
  const classes = [
    sizeClasses[size],
    variantClasses[variant],
    onClick ? 'cursor-pointer' : '',
    className
  ].join(' ');

  return (
    <svg 
      className={classes}
      fill="none" 
      stroke="currentColor" 
      viewBox="0 0 24 24"
      onClick={onClick}
    >
      {icons[name]}
    </svg>
  );
};

// Icon button component
interface IconButtonProps {
  icon: IconName;
  variant?: IconVariant;
  size?: IconSize;
  className?: string;
  onClick?: () => void;
  disabled?: boolean;
}

export const IconButton: React.FC<IconButtonProps> = ({
  icon,
  variant = 'primary',
  size = 'md',
  className = '',
  onClick,
  disabled = false
}) => {
  const buttonClasses = [
    'flex items-center justify-center rounded-full transition-all duration-200',
    variant === 'primary' ? 'bg-[#322266] text-white hover:opacity-90' : 
    variant === 'secondary' ? 'bg-gray-200 text-gray-500 hover:bg-gray-300' : 
    'bg-gray-200 text-gray-500 hover:bg-gray-300',
    size === 'sm' ? 'w-8 h-8' : 
    size === 'md' ? 'w-10 h-10' : 
    'w-12 h-12',
    disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer hover:transform hover:scale-105',
    className
  ].join(' ');

  return (
    <button 
      className={buttonClasses}
      onClick={onClick}
      disabled={disabled}
    >
      <Icon name={icon} variant="default" size={size} className="text-inherit" />
    </button>
  );
};

// Icon showcase component
export const IconShowcase: React.FC = () => {
  return (
    <div className="grid grid-cols-1 gap-6 mb-10">
      {/* First Icon Row */}
      <div className="flex justify-center space-x-8">
        <IconButton icon="search" variant="primary" />
        <Icon name="calendar" variant="default" size="lg" />
        <Icon name="chart-bar" variant="default" size="lg" />
        <Icon name="menu" variant="default" size="lg" />
      </div>
      
      {/* Second Icon Row */}
      <div className="flex justify-center space-x-12">
        <div className="flex space-x-4">
          <IconButton icon="refresh" variant="primary" />
          <IconButton icon="close" variant="secondary" />
          <IconButton icon="check" variant="secondary" />
        </div>
        
        <div className="flex space-x-4">
          <IconButton icon="mail" variant="secondary" />
          <IconButton icon="code" variant="secondary" />
          <IconButton icon="document" variant="secondary" />
        </div>
      </div>
    </div>
  );
}; 