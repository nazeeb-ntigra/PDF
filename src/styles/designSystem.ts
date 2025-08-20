/**
 * PowerDoc Design System
 * 
 * This file defines the design system for PowerDoc as shown in the design document.
 * It includes colors, typography, spacing, and component styles.
 */

export const colors = {
  // Primary colors
  primary: {
    main: '#322266', // Paris M (Primary Color #322266)
  },
  
  // Secondary colors
  secondary: {
    main: '#5289BC', // Purple (Secondary Color #5289BC)
  },
  
  // Supporting colors
  supporting: {
    blue: '#5289BC', // Blue (Supporting Color #5289BC)
    red: '#E83A6F', // Red (Supporting Color #E83A6F)
    purple: '#5289BC', // Purple (Supporting Color #5289BC)
  },
  
  // Neutral colors
  neutral: {
    white: '#FFFFFF',
    black: '#000000',
    gray: {
      50: '#F9FAFB',
      100: '#F3F4F6',
      200: '#E5E7EB',
      300: '#D1D5DB',
      400: '#9CA3AF',
      500: '#6B7280',
      600: '#4B5563',
      700: '#374151',
      800: '#1F2937',
      900: '#111827',
    },
    darkBg: '#1E1E1E' // Dark background from screenshot
  },
  
  // Status colors
  status: {
    success: '#10B981',
    warning: '#F59E0B',
    error: '#EF4444',
    info: '#3B82F6',
  },
  
  // Gradients
  gradients: {
    primary: 'linear-gradient(90deg, #322266 0%, #5289BC 100%)',
  }
};

export const typography = {
  fontFamily: {
    primary: 'Poppins, sans-serif',
  },
  fontWeight: {
    light: 300,
    regular: 400,
    medium: 500,
    semiBold: 600,
    bold: 700,
    extraBold: 800,
  },
  fontSize: {
    xs: '0.75rem',     // 12px
    sm: '0.875rem',    // 14px
    base: '1rem',      // 16px
    lg: '1.125rem',    // 18px
    xl: '1.25rem',     // 20px
    '2xl': '1.5rem',   // 24px
    '3xl': '1.875rem', // 30px
    '4xl': '2.25rem',  // 36px
    '5xl': '3rem',     // 48px
  }
};

export const spacing = {
  xs: '0.25rem',   // 4px
  sm: '0.5rem',    // 8px
  md: '1rem',      // 16px
  lg: '1.5rem',    // 24px
  xl: '2rem',      // 32px
  '2xl': '2.5rem', // 40px
  '3xl': '3rem',   // 48px
};

export const borderRadius = {
  none: '0',
  sm: '0.125rem',   // 2px
  md: '0.375rem',   // 6px
  lg: '0.5rem',     // 8px
  xl: '0.75rem',    // 12px
  '2xl': '1rem',    // 16px
  full: '9999px',   // Circle/Pill
};

export const shadows = {
  sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
  md: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
  lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
  xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
};

// Component-specific styles
export const components = {
  buttons: {
    primary: {
      backgroundColor: colors.primary.main,
      color: colors.neutral.white,
      borderRadius: borderRadius.md,
      padding: `${spacing.sm} ${spacing.lg}`,
      fontWeight: typography.fontWeight.semiBold,
    },
    secondary: {
      backgroundColor: colors.secondary.main,
      color: colors.neutral.white,
      borderRadius: borderRadius.md,
      padding: `${spacing.sm} ${spacing.lg}`,
      fontWeight: typography.fontWeight.semiBold,
    },
    outline: {
      backgroundColor: 'transparent',
      color: colors.primary.main,
      borderColor: colors.primary.main,
      borderWidth: '1px',
      borderRadius: borderRadius.md,
      padding: `${spacing.sm} ${spacing.lg}`,
      fontWeight: typography.fontWeight.semiBold,
    },
  },
  cards: {
    default: {
      backgroundColor: colors.neutral.white,
      borderRadius: borderRadius.lg,
      padding: spacing.lg,
      boxShadow: shadows.sm,
      border: '1px dashed #E5E7EB',
    },
    hover: {
      boxShadow: shadows.md,
      transition: 'box-shadow 0.3s ease, transform 0.3s ease',
      transform: 'translateY(-2px)',
    },
  },
  inputs: {
    default: {
      backgroundColor: colors.neutral.white,
      borderColor: colors.neutral.gray[300],
      borderWidth: '1px',
      borderRadius: borderRadius.md,
      padding: `${spacing.sm} ${spacing.md}`,
      fontSize: typography.fontSize.base,
    },
    focus: {
      borderColor: colors.primary.main,
      boxShadow: `0 0 0 3px rgba(50, 34, 102, 0.1)`,
    },
    error: {
      borderColor: colors.status.error,
      boxShadow: `0 0 0 3px rgba(239, 68, 68, 0.1)`,
    },
  },
};

// Export the entire design system
const designSystem = {
  colors,
  typography,
  spacing,
  borderRadius,
  shadows,
  components,
};

export default designSystem; 