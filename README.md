# Trading Journal - iOS Style Enhanced

A professional trading journal application with smooth iOS-style animations, elegant charts, and a polished dashboard interface. Track your trades, analyze performance, and visualize your trading journey with a premium user experience.

![Trading Journal Demo](public/demo.gif)

## Features

### Core Functionality
- **Trade Management**: Add, edit, and delete trades with full P&L calculations
- **Data Persistence**: Local storage using IndexedDB for reliable data management
- **Import/Export**: CSV and JSON support for data portability
- **Filtering & Sorting**: Organize trades by date, symbol, P&L, and status
- **Responsive Design**: Works seamlessly across all device sizes

### Enhanced UI/UX
- **Glassmorphism Design**: Frosted glass effect with backdrop blur and transparency
- **iOS-Style Animations**: Spring physics for natural motion and smooth transitions
- **Professional Dashboard**: Statistic cards with big numbers and directional icons
- **Interactive Charts**: Performance visualization with detailed tooltips
- **Light/Dark Mode**: System-aware theme switching with smooth transitions

### Advanced Analytics
- **Performance Tracking**: Real-time P&L calculations and balance growth charts
- **Trade Distribution**: Visualize buy/sell ratios, win/loss patterns, and symbol frequency
- **Initial Capital**: Set starting balance for accurate performance metrics
- **Detailed Statistics**: Comprehensive trading analytics and insights

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn package manager

### Installation
```bash
# Clone the repository
git clone <repository-url>

# Navigate to project directory
cd trading-journal

# Install dependencies
npm install
```

### Development
```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

### Usage
1. Open your browser and navigate to `http://localhost:3005` (or the port shown in terminal)
2. Add trades using the "Add New Trade" button
3. View statistics and performance charts in the Statistics panel
4. Customize animations and theme in the Settings panel
5. Export data for backup or analysis

## Key Enhancements

### UI Design
- **Glass Cards**: Frosted glass effect with `backdrop-blur-xl` and transparency
- **Rounded Corners**: Consistent `rounded-2xl` styling across all components
- **Soft Shadows**: Depth perception with subtle shadow effects
- **Statistic Cards**: Big numbers with directional icons (↑ green for profit, ↓ red for loss)

### Animations
- **Page Transitions**: Smooth left/right slide with light blur effect
- **Modal Windows**: Slide-up with spring animation
- **Button Interactions**: Soft tap with opacity and ripple effects
- **Data Updates**: Fade transitions for smooth refresh
- **iOS Switches**: Custom-styled toggle switches

### Charts & Data Visualization
- **Performance Chart**: Line chart with balance/equity visualization
- **Distribution Charts**: Pie charts for buy/sell and win/loss ratios
- **Symbol Analysis**: Bar chart showing most traded symbols
- **Interactive Tooltips**: Detailed information on hover

### Additional Features
- **Initial Capital Tracking**: Set and update starting balance
- **Enhanced Theme System**: Smooth iOS-like light/dark transitions
- **Keyboard Shortcuts**: 
  - Ctrl/Cmd + N: New trade
  - Ctrl/Cmd + E: Export data
  - Ctrl/Cmd + D: Toggle theme
  - Escape: Close modals

## Technical Stack
- **React** with TypeScript for robust component architecture
- **Framer Motion** for smooth, iOS-style animations
- **Tailwind CSS** for responsive, utility-first styling
- **Recharts** for data visualization
- **LocalForage** for IndexedDB-based data persistence
- **Lucide React** for consistent iconography
- **Vite** for fast development and build processes

## Project Structure
```
src/
├── components/     # React components
├── hooks/          # Custom React hooks
├── types/          # TypeScript interfaces and types
├── utils/          # Utility functions and helpers
├── App.tsx         # Main application component
└── main.tsx        # Application entry point
```

## Customization
- **Animation Settings**: Adjust duration, easing, and stagger delays in Settings
- **Theme Preferences**: Choose light, dark, or system theme
- **Initial Capital**: Set starting balance for performance calculations
- **Data Management**: Import/export functionality for backup and migration

## Browser Support
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing
1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a pull request

## License
This project is licensed under the MIT License - see the LICENSE file for details.

## Acknowledgments
- [Framer Motion](https://www.framer.com/motion/) for animation library
- [Tailwind CSS](https://tailwindcss.com/) for styling framework
- [Recharts](https://recharts.org/) for charting components
- [Lucide Icons](https://lucide.dev/) for icon set"# trading-journal" 
