import { colors, typography, borderRadius, shadows } from './designSystem';

/**
 * PowerDoc Design System Tailwind Configuration
 * 
 * This configuration can be merged with the main tailwind.config.js
 * when ready to apply the design system across the project.
 */
const tailwindConfig = {
  theme: {
    extend: {
      colors: {
        // Primary colors
        primary: colors.primary.main,
        
        // Secondary colors
        secondary: colors.secondary.main,
        
        // Supporting colors
        supporting: {
          blue: colors.supporting.blue,
          red: colors.supporting.red,
          purple: colors.supporting.purple,
        },
        
        // Status colors
        status: {
          success: colors.status.success,
          warning: colors.status.warning,
          error: colors.status.error,
          info: colors.status.info,
        },
        
        // Neutral colors (assuming we want to keep Tailwind's gray palette)
        white: colors.neutral.white,
        black: colors.neutral.black,
        gray: colors.neutral.gray,
      },
      
      fontFamily: {
        poppins: typography.fontFamily.primary,
      },
      
      fontWeight: {
        light: typography.fontWeight.light,
        normal: typography.fontWeight.regular,
        medium: typography.fontWeight.medium,
        semibold: typography.fontWeight.semiBold,
        bold: typography.fontWeight.bold,
        extrabold: typography.fontWeight.extraBold,
      },
      
      borderRadius: {
        none: borderRadius.none,
        sm: borderRadius.sm,
        DEFAULT: borderRadius.md,
        md: borderRadius.md,
        lg: borderRadius.lg,
        xl: borderRadius.xl,
        '2xl': borderRadius['2xl'],
        full: borderRadius.full,
      },
      
      boxShadow: {
        sm: shadows.sm,
        DEFAULT: shadows.md,
        md: shadows.md,
        lg: shadows.lg,
        xl: shadows.xl,
        none: 'none',
      },
    },
  },
  plugins: [],
};

export default tailwindConfig; 