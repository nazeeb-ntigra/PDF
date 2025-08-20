import React from 'react';
import '../../styles/designSystem.css';

export type BadgeVariant = 
  | 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info';

export type BadgeSize = 'sm' | 'md' | 'lg';

interface BadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  size?: BadgeSize;
  className?: string;
}

const variantClasses = {
  primary: 'bg-[#322266] text-white',
  secondary: 'bg-[#5289BC] text-white',
  success: 'bg-green-100 text-green-800',
  warning: 'bg-yellow-100 text-yellow-800',
  error: 'bg-red-100 text-red-800',
  info: 'bg-gray-100 text-gray-800',
};

const sizeClasses = {
  sm: 'px-2 py-0.5 text-xs',
  md: 'px-3 py-1 text-xs',
  lg: 'px-4 py-1.5 text-sm',
};

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  className = ''
}) => {
  const classes = [
    'inline-flex items-center justify-center font-semibold rounded-full',
    variantClasses[variant],
    sizeClasses[size],
    className
  ].join(' ');

  return (
    <span className={classes}>
      {children}
    </span>
  );
};

// Badge showcase component showing all variants
export const BadgeShowcase: React.FC = () => {
  const badges = [
    { variant: 'primary' as BadgeVariant, label: 'Primary' },
    { variant: 'secondary' as BadgeVariant, label: 'Secondary' },
    { variant: 'success' as BadgeVariant, label: 'Success' },
    { variant: 'warning' as BadgeVariant, label: 'Warning' },
    { variant: 'error' as BadgeVariant, label: 'Error' },
    { variant: 'info' as BadgeVariant, label: 'Info' },
  ];

  return (
    <div className="flex flex-wrap gap-3">
      {badges.map((badge) => (
        <Badge key={badge.variant} variant={badge.variant}>
          {badge.label}
        </Badge>
      ))}
    </div>
  );
}; 