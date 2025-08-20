# PowerDoc Design System

This design system is created to streamline the product development process by establishing a shared design language and reusable components, leading to increased efficiency, consistency, and faster work.

## Overview

The PowerDoc design system includes:

1. **Design Tokens**: Colors, typography, spacing, etc. defined in JavaScript/TypeScript
2. **CSS Variables**: A set of CSS custom properties to use in stylesheets
3. **Utility Classes**: Pre-defined CSS classes for common styling needs
4. **React Components**: Reusable UI components built on the design system

## How to Use

The design system is structured to be used in isolation without affecting the existing application. You can gradually adopt it without changing current styles.

### Using Design Tokens

```tsx
import { colors, typography, spacing } from '@/styles/designSystem';

// Use in your components
const MyComponent = () => (
  <div style={{ 
    color: colors.primary.main,
    fontFamily: typography.fontFamily.primary,
    padding: spacing.md
  }}>
    Hello World
  </div>
);
```

### Using CSS Variables

Import the CSS file in your component:

```tsx
import '@/styles/designSystem.css';

// Then use CSS variables in your styles
const MyComponent = () => (
  <div style={{ 
    color: 'var(--powerdoc-primary)',
    fontFamily: 'var(--powerdoc-font-family)',
    padding: 'var(--powerdoc-spacing-md)'
  }}>
    Hello World
  </div>
);
```

### Using Utility Classes

Import the CSS file and use pre-defined classes:

```tsx
import '@/styles/designSystem.css';

const MyComponent = () => (
  <div className="powerdoc-card powerdoc-text-lg powerdoc-text-primary">
    This element uses PowerDoc card, text size and color styles
  </div>
);
```

### Using Components

```tsx
import Button from '@/components/design-system/Button';
import Card from '@/components/design-system/Card';

const MyPage = () => (
  <Card title="Example Card">
    <p>Card content goes here</p>
    <Button>Click Me</Button>
  </Card>
);
```

## Integrating with Tailwind

The design system includes a Tailwind configuration that can be merged with your existing config when you're ready to adopt it project-wide:

```js
// tailwind.config.js
const designSystemConfig = require('./src/styles/tailwind.config');

module.exports = {
  // Your existing config
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      // Merge design system theme extensions
      ...designSystemConfig.theme.extend
    },
  },
  plugins: [],
}
```

## Design System Documentation

You can view the design system components and styles by visiting the documentation page at:

```
/design-system
```

## Main Colors

- **Primary**: #32256C (Paris M)
- **Secondary**: #5289BC (Purple)
- **Supporting**:
  - Blue: #5289BC
  - Red: #E83A6F
  - Purple: #5289BC

## Typography

The design system uses Poppins as its primary font with the following weights:
- Extra Bold
- Bold
- Semi Bold
- Medium
- Regular
- Light

## Components

The design system includes several pre-built components:
- Button
- Card
- (More will be added as needed)

## Best Practices

1. **Isolation**: Use the design system alongside existing styles without conflicts
2. **Prefixing**: All classes are prefixed with `powerdoc-` to avoid conflicts
3. **Progressive Adoption**: Gradually adopt the design system in new features first
4. **Consistency**: Use the design system tokens rather than hardcoded values 