# Trading Journal Animation Documentation

## Overview
This document details the animation system implemented in the Trading Journal application, following the specifications for smooth, professional visual experiences.

## Animation Principles

### General Rules
- **Duration**: 180ms–360ms for all animations
- **Easing**: `ease-in-out` or `cubic-bezier(0.2, 0.8, 0.2, 1)`
- **Properties**: Only GPU-friendly properties (transform, opacity)
- **Performance**: Avoids reflow by not animating height, top, left
- **Accessibility**: Respects `prefers-reduced-motion`

### Sequencing
- **Staggering**: 40–80ms per additional element
- **Priority**: Function before visual effect
- **Coordination**: Sequential, non-conflicting animations

## Component-Level Animations

### Add Trade Form
1. **On Focus**: Subtle glow and shadow transition (180ms)
2. **On Save**:
   - Button ripple/pulse animation (220–280ms)
   - Confirmation toast slides up (1.8s duration)
   - Inputs reset with scale-back (0.98 ➜ 1, 200ms)

### New Card Appearance
1. **Entry Animation**:
   - Initial: opacity 0, TranslateY 12–16px, Scale 0.99
   - Final: opacity 1, TranslateY 0, Scale 1
   - Duration: 280–340ms
   - Easing: `cubic-bezier(0.2,0.8,0.2,1)`
2. **Multiple Cards**: 50ms stagger between cards

### Card Delete/Edit
1. **Delete**:
   - Fade-out + Slide-down
   - Shadow fades
   - Duration: 240–300ms
2. **Edit Save**:
   - Subtle pulse (scale 0.98 ➜ 1)
   - Temporary highlight color
3. **Delete Confirmation**:
   - Toast with "Undo" (3.5s duration)
   - No modal interruptions

### Hover and Focus on Card
1. **Hover**:
   - Scale 1.02–1.04
   - Elevated shadow
   - Duration: 180–220ms
2. **Action Icons**:
   - Slide in + fade
   - Duration: 160–200ms

### Filtering and Reordering
1. **Card Rearrangement**:
   - Animated grid/masonry layout
   - Translate + opacity for smooth repositioning
   - Staggered effect for polish

### Light/Dark Mode Toggle
1. **Color Transitions**:
   - Background, text, card colors
   - Duration: 400–600ms
2. **Toggle Icon**:
   - Morph animation (sun/moon)

### Micro-interactions
1. **Icons**:
   - Instant feedback (scale/pulse)
2. **Successful Save**:
   - Checkmark icon flashes inside button
3. **Profit/Loss Indicator**:
   - Auto-calculation on exit price
   - Animated color flash (green/red)

## Feature Animations

### Profit/Loss Indicator
- Auto-calculates on exit price entry
- Animated color flash (green for profit, red for loss)

### Sparkline (Planned)
- Tiny performance chart per card
- Subtle reveal animation

### Undo Stack
- Visible bar with countdown animation
- Smooth progress indication

### CSV Export/Import
- Small progress bar animation
- Toast notification on completion

### Snapshot Button (Planned)
- Screenshot animation (camera flash effect)

### Keyboard Shortcuts
- Add/save/delete functionality
- Temporary overlay feedback

### Mini Stats Page
- Animated stat cards with staggered entry
- Smooth transitions between views

### Onboarding Micro-tours (Planned)
- First-time guide with focus animations
- Step-by-step walkthrough

## Technical Implementation

### Animation Libraries
- **Framer Motion**: Primary animation library
- **GSAP**: Secondary option for complex sequences
- **Lottie**: For complex lightweight animations

### Performance Optimization
- Virtualized long trade lists
- Efficient DOM updates
- RequestAnimationFrame for smooth rendering
- CSS containment for layout isolation

### Animation Settings
```typescript
interface AnimationSettings {
  enabled: boolean;
  duration: {
    fast: number;    // 180ms
    normal: number;  // 280ms
    slow: number;    // 360ms
  };
  easing: string;    // 'cubic-bezier(0.2, 0.8, 0.2, 1)'
  stagger: number;   // 50ms
}
```

## Accessibility Compliance

### Reduced Motion Support
- Fully respects `prefers-reduced-motion`
- Disables heavy motion when requested
- Maintains functionality without animations

### Keyboard Navigation
- All interactive elements keyboard accessible
- Visible focus outlines
- Logical tab order

### Screen Reader Support
- `aria-live` regions for dynamic content
- Proper labeling of interactive elements
- Semantic HTML structure

## Testing Guidelines

### Animation Verification
1. Adding trade shows card with Fade-in + Slide-up
2. Deleting trade triggers Undo toast with animated restore
3. Filtering smoothly rearranges cards
4. Dark/Light toggle transitions without flicker
5. All animations can be globally disabled
6. Respect `prefers-reduced-motion`
7. Data persists locally after reload
8. Input responsiveness remains instant

### Performance Testing
1. 60fps animation performance
2. No layout thrashing
3. Efficient memory usage
4. Smooth scrolling with many cards

## Customization Guide

### Adjusting Timings
```css
/* In tailwind.config.js */
theme: {
  extend: {
    transitionDuration: {
      '180': '180ms',
      '220': '220ms',
      '280': '280ms',
      '320': '320ms',
      '360': '360ms',
    }
  }
}
```

### Modifying Easing
```css
/* In tailwind.config.js */
theme: {
  extend: {
    transitionTimingFunction: {
      'smooth': 'cubic-bezier(0.2, 0.8, 0.2, 1)',
    }
  }
}
```

### Changing Stagger Delays
```typescript
// In animation utilities
const staggerDelay = 50; // milliseconds
```

## Troubleshooting

### Common Issues
1. **Animations not smooth**: Check for layout thrashing
2. **Performance drops**: Verify virtualization is working
3. **Missing animations**: Confirm `prefers-reduced-motion` setting
4. **Flickering transitions**: Ensure proper timing functions

### Debugging Tips
1. Use browser DevTools performance tab
2. Check for forced synchronous layouts
3. Monitor animation frame rates
4. Test with various `prefers-reduced-motion` settings