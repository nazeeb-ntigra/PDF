import React from 'react';
import '../../styles/designSystem.css';

export type TypographyVariant = 
  | 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' 
  | 'body1' | 'body2' | 'caption' | 'overline';

export type TypographyWeight = 
  | 'light' | 'regular' | 'medium' | 'semibold' | 'bold' | 'extrabold';

export type TypographyColor = 
  | 'primary' | 'secondary' | 'supporting-blue' | 'supporting-red' 
  | 'white' | 'gray-50' | 'gray-100' | 'gray-200' | 'gray-300' 
  | 'gray-400' | 'gray-500' | 'gray-600' | 'gray-700' | 'gray-800' | 'gray-900';

interface TypographyProps {
  variant?: TypographyVariant;
  weight?: TypographyWeight;
  color?: TypographyColor;
  className?: string;
  children: React.ReactNode;
  component?: keyof React.JSX.IntrinsicElements;
}

const variantClasses = {
  h1: 'powerdoc-text-5xl',
  h2: 'powerdoc-text-4xl',
  h3: 'powerdoc-text-3xl',
  h4: 'powerdoc-text-2xl',
  h5: 'powerdoc-text-xl',
  h6: 'powerdoc-text-lg',
  body1: 'powerdoc-text-base',
  body2: 'powerdoc-text-sm',
  caption: 'powerdoc-text-xs',
  overline: 'powerdoc-text-xs uppercase tracking-wider',
};

const weightClasses = {
  light: 'powerdoc-font-light',
  regular: 'powerdoc-font-regular',
  medium: 'powerdoc-font-medium',
  semibold: 'powerdoc-font-semibold',
  bold: 'powerdoc-font-bold',
  extrabold: 'powerdoc-font-extrabold',
};

const colorClasses = {
  primary: 'powerdoc-text-primary',
  secondary: 'powerdoc-text-secondary',
  'supporting-blue': 'powerdoc-text-supporting-blue',
  'supporting-red': 'powerdoc-text-supporting-red',
  white: 'powerdoc-text-white',
  'gray-50': 'text-gray-50',
  'gray-100': 'text-gray-100',
  'gray-200': 'text-gray-200',
  'gray-300': 'text-gray-300',
  'gray-400': 'text-gray-400',
  'gray-500': 'text-gray-500',
  'gray-600': 'text-gray-600',
  'gray-700': 'text-gray-700',
  'gray-800': 'text-gray-800',
  'gray-900': 'text-gray-900',
};

export const Typography: React.FC<TypographyProps> = ({
  variant = 'body1',
  weight = 'regular',
  color = 'gray-800',
  className = '',
  children,
  component
}) => {
  const Component = component || getDefaultComponent(variant);
  
  const classes = [
    'powerdoc-font',
    variantClasses[variant],
    weightClasses[weight],
    colorClasses[color],
    className
  ].join(' ');

  return React.createElement(Component as React.ElementType, { className: classes }, children);
};

function getDefaultComponent(variant: TypographyVariant): keyof React.JSX.IntrinsicElements {
  switch (variant) {
    case 'h1': return 'h1';
    case 'h2': return 'h2';
    case 'h3': return 'h3';
    case 'h4': return 'h4';
    case 'h5': return 'h5';
    case 'h6': return 'h6';
    case 'overline': return 'span';
    default: return 'p';
  }
}

// Typography demonstration component as shown in design system
export const TypographyShowcase: React.FC = () => {
  const weights: TypographyWeight[] = ['extrabold', 'bold', 'semibold', 'medium', 'regular', 'light'];
  const weightLabels = ['Extra Bold', 'Bold', 'Semi Bold', 'Medium', 'Regular', 'Light'];

  return (
    <div>
      {weights.map((weight, index) => (
        <div key={weight} className="mb-6 flex">
          <div className="w-[150px] text-gray-700">
            <Typography variant="body1" color="gray-700">Type phase:</Typography>
          </div>
          <div className="text-2xl font-extrabold text-gray-800">
            <Typography variant="h4" weight={weight} color="gray-800">Poppins</Typography>
          </div>
          <div className="ml-16 text-2xl font-extrabold text-gray-800">
            <Typography variant="h4" weight={weight} color="gray-800">{weightLabels[index]}</Typography>
          </div>
        </div>
      ))}
    </div>
  );
}; 