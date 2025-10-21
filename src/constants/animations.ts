// Animation duration constants
export const ANIMATION_DURATION = {
  fast: 150,
  normal: 250,
  slow: 350,
  slower: 500,
} as const;

// Animation easing curves
export const EASING = {
  easeIn: 'ease-in',
  easeOut: 'ease-out',
  easeInOut: 'ease-in-out',
  spring: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
} as const;

// Scale values for interactions
export const SCALE = {
  pressed: 0.95,
  hover: 1.02,
  normal: 1,
} as const;

// Opacity values
export const OPACITY = {
  disabled: 0.5,
  pressed: 0.8,
  hover: 0.9,
  normal: 1,
} as const;

// Spring animation config
export const SPRING_CONFIG = {
  damping: 15,
  mass: 1,
  stiffness: 200,
} as const;
