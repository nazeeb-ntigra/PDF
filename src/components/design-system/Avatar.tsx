import React from 'react';
import { Icon } from './Icon';
import '../../styles/designSystem.css';

export type AvatarSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

interface AvatarProps {
  src?: string;
  alt?: string;
  name?: string;
  size?: AvatarSize;
  className?: string;
  onClick?: () => void;
}

const sizeClasses = {
  xs: 'w-6 h-6',
  sm: 'w-8 h-8',
  md: 'w-12 h-12',
  lg: 'w-16 h-16',
  xl: 'w-20 h-20',
};

const iconSizes = {
  xs: 'xs' as const,
  sm: 'sm' as const,
  md: 'md' as const,
  lg: 'lg' as const,
  xl: 'xl' as const,
};

export const Avatar: React.FC<AvatarProps> = ({
  src,
  alt,
  name,
  size = 'md',
  className = '',
  onClick
}) => {
  const classes = [
    sizeClasses[size],
    'rounded-full border-2 border-white flex items-center justify-center overflow-hidden',
    onClick ? 'cursor-pointer hover:opacity-80' : '',
    className
  ].join(' ');

  // Generate initials from name
  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(word => word.charAt(0))
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  // Generate background color based on name
  const getBackgroundColor = (name: string) => {
    const colors = ['bg-blue-400', 'bg-blue-500', 'bg-blue-600', 'bg-green-400', 'bg-purple-400', 'bg-pink-400'];
    const index = name.length % colors.length;
    return colors[index];
  };

  if (src) {
    return (
      <img
        src={src}
        alt={alt || name}
        className={classes}
        onClick={onClick}
      />
    );
  }

  if (name) {
    return (
      <div
        className={`${classes} ${getBackgroundColor(name)} text-white font-medium`}
        onClick={onClick}
      >
        <span className={size === 'xs' ? 'text-xs' : size === 'sm' ? 'text-sm' : 'text-base'}>
          {getInitials(name)}
        </span>
      </div>
    );
  }

  return (
    <div
      className={`${classes} bg-gray-200 text-gray-400`}
      onClick={onClick}
    >
      <Icon name="user" size={iconSizes[size]} />
    </div>
  );
};

// Avatar group component for overlapping avatars
interface AvatarGroupProps {
  children: React.ReactNode;
  max?: number;
  className?: string;
}

export const AvatarGroup: React.FC<AvatarGroupProps> = ({
  children,
  max = 3,
  className = ''
}) => {
  const avatars = React.Children.toArray(children).slice(0, max);
  const remaining = React.Children.count(children) - max;

  return (
    <div className={`flex -space-x-2 ${className}`}>
      {avatars}
      {remaining > 0 && (
        <div className="w-12 h-12 rounded-full bg-gray-100 border-2 border-white flex items-center justify-center text-xs font-medium text-gray-500">
          +{remaining}
        </div>
      )}
    </div>
  );
};

// Avatar showcase component
export const AvatarShowcase: React.FC = () => {
  return (
    <div className="flex justify-center">
      <AvatarGroup>
        <Avatar name="John Doe" size="md" />
        <Avatar name="Jane Smith" size="md" />  
        <Avatar name="Mike Johnson" size="md" />
      </AvatarGroup>
    </div>
  );
}; 