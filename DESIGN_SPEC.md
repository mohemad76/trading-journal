# Trading Journal Design Specification

## Overview
Design specifications for the Trading Journal application, focusing on a clean, professional interface with smooth animations.

## Color Palette

### Light Theme
- **Background**: #F8FAFC (slate-50) to #F1F5F9 (slate-100) gradient
- **Cards**: #FFFFFF (white)
- **Text**: #0F172A (slate-900)
- **Borders**: #E2E8F0 (slate-200)
- **Primary**: #2563EB (blue-600)
- **Success**: #16A34A (green-600)
- **Warning**: #EA580C (orange-600)
- **Error**: #DC2626 (red-600)

### Dark Theme
- **Background**: #0F172A (slate-900) to #1E293B (slate-800) gradient
- **Cards**: #1E293B (slate-800)
- **Text**: #F1F5F9 (slate-100)
- **Borders**: #334155 (slate-700)
- **Primary**: #3B82F6 (blue-500)
- **Success**: #4ADE80 (green-400)
- **Warning**: #FB923C (orange-400)
- **Error**: #F87171 (red-400)

## Typography

### Font Family
- **Primary**: System UI fonts (San Francisco, Segoe UI, Roboto, etc.)

### Font Sizes
- **Headers**: 24px (1.5rem) - Bold
- **Subheaders**: 18px (1.125rem) - Semibold
- **Body**: 16px (1rem) - Regular
- **Captions**: 14px (0.875rem) - Medium
- **Labels**: 12px (0.75rem) - Medium

### Line Heights
- **Headers**: 1.2
- **Body**: 1.5
- **Compact**: 1.3

## Spacing System

### Base Unit
- **Base**: 4px

### Scale
- **2xs**: 4px (1 unit)
- **xs**: 8px (2 units)
- **sm**: 12px (3 units)
- **md**: 16px (4 units)
- **lg**: 24px (6 units)
- **xl**: 32px (8 units)
- **2xl**: 48px (12 units)

## Component Specifications

### Buttons
- **Height**: 40px
- **Padding**: 16px horizontal, 8px vertical
- **Border Radius**: 8px
- **Font Weight**: 500 (Medium)
- **Transition**: All properties 220ms ease-smooth

### Input Fields
- **Height**: 48px
- **Padding**: 16px
- **Border Radius**: 8px
- **Border Width**: 1px
- **Focus Ring**: 2px with 2px offset
- **Transition**: All properties 180ms ease-smooth

### Cards
- **Padding**: 24px
- **Border Radius**: 12px
- **Box Shadow**: 0 4px 6px -1px rgba(0, 0, 0, 0.1)
- **Border**: 1px solid
- **Transition**: Transform and shadow 220ms ease-smooth

### Toast Notifications
- **Padding**: 16px
- **Border Radius**: 8px
- **Box Shadow**: 0 10px 15px -3px rgba(0, 0, 0, 0.1)
- **Min Width**: 320px
- **Max Width**: 480px

## Animation Specifications

### Easing Functions
- **Standard**: cubic-bezier(0.2, 0.8, 0.2, 1)
- **Entrance**: ease-out
- **Exit**: ease-in

### Duration Scale
- **Fast**: 180ms
- **Normal**: 280ms
- **Slow**: 360ms
- **Stagger**: 50ms between elements

### Animation Types

#### Entry Animations
- **Fade In**: opacity 0 → 1
- **Slide Up**: translateY 16px → 0
- **Scale Up**: scale 0.99 → 1

#### Exit Animations
- **Fade Out**: opacity 1 → 0
- **Slide Down**: translateY 0 → 12px
- **Scale Down**: scale 1 → 0.98

#### Interactive Animations
- **Hover**: scale 1 → 1.02
- **Press**: scale 1 → 0.95
- **Focus**: glow effect with shadow

## Layout Specifications

### Breakpoints
- **Mobile**: 0px - 768px
- **Tablet**: 769px - 1024px
- **Desktop**: 1025px - 1280px
- **Large Desktop**: 1281px+

### Container Widths
- **Mobile**: 100% with 16px padding
- **Tablet**: 768px max-width
- **Desktop**: 1024px max-width
- **Large Desktop**: 1280px max-width

### Grid System
- **Columns**: 12-column grid
- **Gutters**: 24px
- **Margins**: 16px (mobile) / 24px (desktop)

## Icon Specifications

### Sizes
- **Small**: 16px
- **Medium**: 20px
- **Large**: 24px
- **X-Large**: 32px

### Style
- **Weight**: Regular (stroke width 1.5px)
- **Rounded**: Consistent corner radius
- **Consistent**: Same visual weight across all icons

## State Specifications

### Loading States
- **Skeleton**: 20% opacity shimmer animation
- **Spinner**: 16px with 2px stroke
- **Progress**: 4px height with rounded ends

### Error States
- **Color**: Error color (#DC2626)
- **Icon**: XCircle or AlertTriangle
- **Border**: 1px solid error color

### Success States
- **Color**: Success color (#16A34A)
- **Icon**: CheckCircle or Check
- **Border**: 1px solid success color

## Accessibility Specifications

### Contrast Ratios
- **Text**: Minimum 4.5:1 against background
- **Interactive**: Minimum 3:1 against background
- **Large Text**: Minimum 3:1 against background

### Focus Indicators
- **Ring**: 2px solid primary color
- **Offset**: 2px from element
- **Shape**: Follows element border-radius

### Motion Preferences
- **Respect**: prefers-reduced-motion media query
- **Disable**: All non-essential animations
- **Maintain**: Core functionality without animations

## Responsive Behavior

### Mobile First
- **Stack**: Vertical layout for all components
- **Touch**: 44px minimum touch targets
- **Navigation**: Hamburger menu for secondary actions

### Tablet Enhancements
- **Split**: Two-column layout where appropriate
- **Expand**: More information visible
- **Refine**: Touch targets optimized

### Desktop Optimizations
- **Multi-column**: Grid layouts for data display
- **Keyboard**: Full keyboard navigation
- **Hover**: Enhanced hover states

## Export Specifications

### File Formats
- **Design**: Figma (.fig)
- **Assets**: SVG for icons, PNG for images
- **Documentation**: PDF for specifications

### Asset Naming
- **Format**: component-state-variant
- **Example**: button-primary-hover, card-default-shadow
- **Consistency**: All lowercase with hyphens

## Version Control

### Design Tokens
- **Source**: JSON token files
- **Sync**: Automatic with development
- **Update**: When design changes

### Component Library
- **Master**: Figma component library
- **Instances**: Linked to master components
- **Overrides**: Only when necessary

## Handoff Specifications

### Developer Notes
- **Animation**: Include timing and easing details
- **States**: Document all interactive states
- **Responsive**: Specify breakpoint behaviors

### Asset Delivery
- **Export**: SVG for all icons and illustrations
- **Optimize**: Compressed without quality loss
- **Organize**: By component and state