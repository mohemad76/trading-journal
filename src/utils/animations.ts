import { Variants } from 'framer-motion';
import { AnimationSettings } from '../types';

// Check if user prefers reduced motion
export const prefersReducedMotion = (): boolean => {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
};

// Default animation settings
export const defaultAnimationSettings: AnimationSettings = {
  enabled: true,
  duration: { fast: 180, normal: 280, slow: 360 },
  easing: 'spring',
  stagger: 50,
  spring: {
    type: 'spring',
    stiffness: 300,
    damping: 30,
    mass: 1
  }
};

// iOS-style spring configuration
export const iosSpring = {
  type: 'spring',
  stiffness: 1000,
  damping: 50,
  mass: 1
};

// Get effective duration considering reduced motion preference
export const getEffectiveDuration = (
  duration: number,
  animationSettings: AnimationSettings
): number => {
  if (!animationSettings.enabled || prefersReducedMotion()) {
    return 0.01;
  }
  return duration / 1000; // Convert to seconds for Framer Motion
};

// Get spring transition configuration
export const getSpringTransition = (settings: AnimationSettings) => {
  if (!settings.enabled || prefersReducedMotion()) {
    return { duration: 0.01 };
  }
  return settings.spring || {
    type: 'spring',
    stiffness: 300,
    damping: 30,
    mass: 1
  };
};

// iOS-style page transition variants
export const pageTransitionVariants: Variants = {
  hidden: {
    opacity: 0,
    x: 20,
    filter: 'blur(4px)',
  },
  visible: (settings: AnimationSettings) => ({
    opacity: 1,
    x: 0,
    filter: 'blur(0px)',
    transition: {
      type: 'spring',
      stiffness: 100,
      damping: 20,
      mass: 1,
      ...getSpringTransition(settings),
    },
  }),
  exit: {
    opacity: 0,
    x: -20,
    filter: 'blur(4px)',
    transition: {
      type: 'spring',
      stiffness: 100,
      damping: 20,
      mass: 1,
    },
  },
};

// iOS-style modal transition variants
export const modalTransitionVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 100,
    scale: 0.9,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: iosSpring,
  },
  exit: {
    opacity: 0,
    y: 100,
    scale: 0.9,
    transition: iosSpring,
  },
};

// Card animation variants
export const cardVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 16,
    scale: 0.99,
  },
  visible: (settings: AnimationSettings) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: getSpringTransition(settings),
  }),
  exit: (settings: AnimationSettings) => ({
    opacity: 0,
    y: 12,
    scale: 0.98,
    transition: getSpringTransition(settings),
  }),
  hover: (settings: AnimationSettings) => ({
    scale: 1.02,
    transition: getSpringTransition(settings),
  }),
};

// Form animation variants
export const formVariants: Variants = {
  hidden: {
    opacity: 0,
    y: -8,
  },
  visible: (settings: AnimationSettings) => ({
    opacity: 1,
    y: 0,
    transition: getSpringTransition(settings),
  }),
  saving: (settings: AnimationSettings) => ({
    scale: 0.98,
    transition: getSpringTransition(settings),
  }),
  saved: (settings: AnimationSettings) => ({
    scale: 1,
    transition: getSpringTransition(settings),
  }),
};

// Toast animation variants
export const toastVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 100,
    scale: 0.95,
  },
  visible: (settings: AnimationSettings) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: getSpringTransition(settings),
  }),
  exit: (settings: AnimationSettings) => ({
    opacity: 0,
    y: 100,
    scale: 0.95,
    transition: getSpringTransition(settings),
  }),
};

// Button animation variants
export const buttonVariants: Variants = {
  idle: {
    scale: 1,
  },
  hover: (settings: AnimationSettings) => ({
    scale: 1.02,
    transition: getSpringTransition(settings),
  }),
  tap: (settings: AnimationSettings) => ({
    scale: 0.95,
    transition: getSpringTransition(settings),
  }),
  pulse: (settings: AnimationSettings) => ({
    scale: [1, 0.98, 1],
    transition: getSpringTransition(settings),
  }),
};

// Container animation variants for staggered children
export const containerVariants: Variants = {
  hidden: {
    opacity: 0,
  },
  visible: (settings: AnimationSettings) => ({
    opacity: 1,
    transition: {
      staggerChildren: getEffectiveDuration(settings.stagger, settings),
      delayChildren: getEffectiveDuration(50, settings),
      ...getSpringTransition(settings),
    },
  }),
};

// Modal/Dialog animation variants
export const modalVariants: Variants = {
  hidden: {
    opacity: 0,
    scale: 0.95,
    y: 20,
  },
  visible: (settings: AnimationSettings) => ({
    opacity: 1,
    scale: 1,
    y: 0,
    transition: getSpringTransition(settings),
  }),
  exit: (settings: AnimationSettings) => ({
    opacity: 0,
    scale: 0.95,
    y: 20,
    transition: getSpringTransition(settings),
  }),
};

// Icon animation variants
export const iconVariants: Variants = {
  hidden: {
    opacity: 0,
    scale: 0.8,
  },
  visible: (settings: AnimationSettings) => ({
    opacity: 1,
    scale: 1,
    transition: getSpringTransition(settings),
  }),
  spin: (settings: AnimationSettings) => ({
    rotate: 360,
    transition: {
      duration: getEffectiveDuration(1000, settings),
      ease: 'linear',
      repeat: Infinity,
    },
  }),
};

// Input focus animation variants
export const inputVariants: Variants = {
  blur: {
    scale: 1,
    borderColor: 'rgb(203 213 225)', // slate-300
  },
  focus: (settings: AnimationSettings) => ({
    scale: 1.01,
    borderColor: 'rgb(59 130 246)', // blue-500
    transition: getSpringTransition(settings),
  }),
};

// Theme transition
export const themeTransition = {
  type: 'spring',
  stiffness: 300,
  damping: 30,
  mass: 1,
};

// Utility function to create custom variants with settings
export const createVariants = (
  baseVariants: Variants,
  customSettings?: Partial<AnimationSettings>
): Variants => {
  return baseVariants;
};

// Ripple effect animation
export const createRippleEffect = (
  event: React.MouseEvent,
  settings: AnimationSettings
) => {
  const button = event.currentTarget;
  const circle = document.createElement('span');
  const diameter = Math.max(button.clientWidth, button.clientHeight);
  const radius = diameter / 2;
  
  const rect = button.getBoundingClientRect();
  circle.style.width = circle.style.height = `${diameter}px`;
  circle.style.left = `${event.clientX - rect.left - radius}px`;
  circle.style.top = `${event.clientY - rect.top - radius}px`;
  circle.classList.add('ripple');
  
  const ripple = button.getElementsByClassName('ripple')[0];
  if (ripple) {
    ripple.remove();
  }
  
  button.appendChild(circle);
  
  // Remove ripple after animation
  setTimeout(() => {
    circle.remove();
  }, settings.duration.normal);
};