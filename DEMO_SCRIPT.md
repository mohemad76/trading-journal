# Trading Journal Demo Script

## Setup
1. Open browser and navigate to http://localhost:3000
2. Ensure dark mode is enabled for full effect demonstration
3. Open developer tools to show performance

## Demo Sequence

### 1. Initial Load (0:00-0:10)
- Show clean, professional interface
- Highlight smooth loading animations
- Point out responsive design

### 2. Adding a Trade (0:10-0:30)
- Click "Add New Trade" button
- Show form expansion animation
- Fill in trade details:
  - Symbol: AAPL
  - Side: Buy
  - Quantity: 100
  - Entry Price: 150.00
- Click "Save Trade"
- Show button pulse animation
- Show toast notification sliding up
- Show new card fade-in + slide-up animation

### 3. Adding More Trades (0:30-0:50)
- Add second trade:
  - Symbol: TSLA
  - Side: Sell
  - Quantity: 50
  - Entry Price: 200.00
  - Exit Price: 210.00
- Show staggered card animations
- Add third trade with different symbol

### 4. Hover Effects (0:50-1:10)
- Hover over first card
- Show scale and shadow animation
- Hover over action buttons
- Show slide-in animation for edit/delete

### 5. Filtering (1:10-1:30)
- Type "AAPL" in search
- Show filtering animation
- Clear search
- Click "Profit" filter
- Show reordering animation

### 6. Deleting a Trade (1:30-1:50)
- Click delete on first card
- Show fade-out + slide-down animation
- Show undo toast with countdown
- Click undo to restore

### 7. Theme Toggle (1:50-2:10)
- Click theme toggle button
- Show smooth color transitions
- Show icon morph animation
- Toggle back to light mode

### 8. Statistics View (2:10-2:30)
- Click statistics icon
- Show dashboard with animated stat cards
- Point out staggered entry animations

### 9. Export Functionality (2:30-2:50)
- Click export button
- Show toast notification
- Show file download

### 10. Performance Check (2:50-3:00)
- Scroll through many trades
- Show smooth 60fps performance
- Highlight no jank or stutter

## Key Points to Highlight

1. **Smooth Animations**: All animations are 60fps and jank-free
2. **Professional Design**: Clean, modern interface with attention to detail
3. **Accessibility**: Full keyboard navigation and screen reader support
4. **Performance**: Efficient storage and rendering even with many trades
5. **No Login Required**: All data stored locally with export capability

## Technical Highlights

1. **Framer Motion**: Used for all animations
2. **IndexedDB**: Persistent storage via localForage
3. **TypeScript**: Full type safety
4. **Tailwind CSS**: Consistent design system
5. **Responsive Design**: Works on all device sizes

## Closing (3:00-3:10)
- Summarize key features
- Highlight animation quality
- Mention ease of use
- Show export/import capability