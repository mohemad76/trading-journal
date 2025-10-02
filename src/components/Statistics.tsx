import React, { useState, useEffect, lazy, Suspense, ComponentType } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, DollarSign, Target, Calendar, Percent, Settings } from 'lucide-react';
import { Trade, TradeStats } from '../types';
import { calculateTradeStats, formatCurrency, formatPercentage } from '../utils/calculations';
import { cardVariants, containerVariants } from '../utils/animations';
import { useAnimationSettings } from '../hooks/useTheme';
import { storage } from '../utils/storage';

// Dynamically import heavy charting components
const PerformanceChart = lazy(() => 
  import('./PerformanceChart').then(module => ({ default: module.PerformanceChart as ComponentType<any> }))
);
const TradeDistributionChart = lazy(() => 
  import('./TradeDistributionChart').then(module => ({ default: module.TradeDistributionChart as ComponentType<any> }))
);

interface StatisticsProps {
  trades: Trade[];
}

interface InitialCapitalSettings {
  amount: number;
}

interface StatCardProps {
  title: string;
  value: string;
  icon: React.ComponentType<{ className?: string }>;
  isProfit?: boolean;
  isLoss?: boolean;
  index: number;
}

const StatCard: React.FC<StatCardProps> = ({ title, value, icon: Icon, isProfit, isLoss, index }) => {
  const { settings } = useAnimationSettings();

  // Determine the appropriate icon and styling
  let iconClass = "stat-card-icon stat-card-neutral";
  if (isProfit) {
    iconClass = "stat-card-icon stat-card-profit";
  } else if (isLoss) {
    iconClass = "stat-card-icon stat-card-loss";
  }

  return (
    <motion.div
      className="stat-card"
      variants={cardVariants}
      custom={settings}
      style={{
        animationDelay: `${index * (settings.stagger / 1000)}s`
      }}
      whileHover={{ 
        scale: 1.02,
        transition: { duration: 0.2 }
      }}
    >
      <div className={iconClass}>
        {Icon && <Icon className="w-6 h-6" />}
        {isProfit && !Icon && <TrendingUp className="w-6 h-6" />}
        {isLoss && !Icon && <TrendingDown className="w-6 h-6" />}
      </div>
      <div>
        <p className="text-sm font-medium text-slate-400 mb-1">
          {title}
        </p>
        <p className="text-2xl font-bold text-slate-100">
          {value}
        </p>
      </div>
    </motion.div>
  );
};

export const Statistics: React.FC<StatisticsProps> = ({ trades }) => {
  const { settings } = useAnimationSettings();
  const stats = calculateTradeStats(trades);
  const [initialCapital, setInitialCapital] = useState<number>(10000);
  const [showCapitalSettings, setShowCapitalSettings] = useState(false);
  
  // Load initial capital from storage
  useEffect(() => {
    const loadInitialCapital = async () => {
      try {
        const savedCapital = await storage.getInitialCapital();
        setInitialCapital(savedCapital);
      } catch (error) {
        console.error('Error loading initial capital:', error);
      }
    };
    
    loadInitialCapital();
  }, []);
  
  const handleInitialCapitalChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseFloat(e.target.value) || 0;
    setInitialCapital(value);
  };
  
  const saveInitialCapital = async () => {
    try {
      await storage.saveInitialCapital(initialCapital);
      setShowCapitalSettings(false);
    } catch (error) {
      console.error('Error saving initial capital:', error);
    }
  };

  const statCards = [
    {
      title: 'Total Trades',
      value: stats.totalTrades.toString(),
      icon: Target,
      isProfit: false,
      isLoss: false
    },
    {
      title: 'Total P&L',
      value: formatCurrency(stats.totalPnL),
      icon: DollarSign,
      isProfit: stats.totalPnL >= 0,
      isLoss: stats.totalPnL < 0
    },
    {
      title: 'Win Rate',
      value: formatPercentage(stats.winRate),
      icon: Percent,
      isProfit: false,
      isLoss: false
    },
    {
      title: 'Winning Trades',
      value: stats.winningTrades.toString(),
      icon: TrendingUp,
      isProfit: true,
      isLoss: false
    },
    {
      title: 'Losing Trades',
      value: stats.losingTrades.toString(),
      icon: TrendingDown,
      isProfit: false,
      isLoss: true
    },
    {
      title: 'Average Win',
      value: formatCurrency(stats.averageWin),
      icon: TrendingUp,
      isProfit: true,
      isLoss: false
    },
    {
      title: 'Average Loss',
      value: formatCurrency(stats.averageLoss),
      icon: TrendingDown,
      isProfit: false,
      isLoss: true
    },
    {
      title: 'Largest Win',
      value: formatCurrency(stats.largestWin),
      icon: TrendingUp,
      isProfit: true,
      isLoss: false
    },
    {
      title: 'Largest Loss',
      value: formatCurrency(stats.largestLoss),
      icon: TrendingDown,
      isProfit: false,
      isLoss: true
    }
  ];

  if (trades.length === 0) {
    return (
      <motion.div
        className="text-center py-16"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <div className="max-w-md mx-auto">
          <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-4">
            <TrendingUp className="w-8 h-8 text-slate-500" />
          </div>
          <h3 className="text-lg font-medium text-slate-100 mb-2">
            No statistics available
          </h3>
          <p className="text-slate-400">
            Add some trades to see your performance statistics.
          </p>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      className="space-y-6"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      custom={settings}
    >
      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {statCards.map((stat, index) => (
          <StatCard
            key={stat.title}
            title={stat.title}
            value={stat.value}
            icon={stat.icon}
            isProfit={stat.isProfit}
            isLoss={stat.isLoss}
            index={index}
          />
        ))}
      </div>

      {/* Additional Insights */}
      <motion.div
        className="glass-card p-6"
        variants={cardVariants}
        custom={settings}
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-slate-100">
            Trading Insights
          </h3>
          <button
            onClick={() => setShowCapitalSettings(true)}
            className="p-2 text-slate-400 hover:text-slate-200 
                       rounded-lg hover:bg-slate-800/50 
                       transition-colors duration-180 backdrop-blur-sm"
            title="Set Initial Capital"
          >
            <Settings className="w-5 h-5" />
          </button>
        </div>
        
        {/* Initial Capital Settings Modal */}
        {showCapitalSettings && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowCapitalSettings(false)}
          >
            <motion.div
              className="glass-card w-full max-w-md mx-4"
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              onClick={(e) => e.stopPropagation()}
            >
              <h3 className="text-lg font-semibold text-slate-100 mb-4">
                Set Initial Capital
              </h3>
              <div className="mb-4">
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Initial Capital ($)
                </label>
                <input
                  type="number"
                  value={initialCapital}
                  onChange={handleInitialCapitalChange}
                  className="w-full px-4 py-3 rounded-xl border border-slate-700/50
                             bg-slate-800/80 text-slate-100
                             focus:ring-2 focus:ring-green-500 focus:border-green-500
                             transition-all duration-180 ease-smooth backdrop-blur-sm"
                />
              </div>
              <div className="flex justify-end gap-3">
                <button
                  onClick={() => setShowCapitalSettings(false)}
                  className="px-4 py-2 bg-slate-800/80 hover:bg-slate-700/80 text-slate-200
                             font-medium rounded-xl transition-all duration-220 ease-smooth
                             backdrop-blur-sm"
                >
                  Cancel
                </button>
                <button
                  onClick={saveInitialCapital}
                  className="button-ios"
                >
                  Save
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Risk Reward Ratio */}
          {stats.averageLoss > 0 && (
            <div>
              <h4 className="text-sm font-medium text-slate-400 mb-2">
                Risk/Reward Ratio
              </h4>
              <p className="text-xl font-bold text-slate-100">
                1:{(stats.averageWin / stats.averageLoss).toFixed(2)}
              </p>
              <p className="text-xs text-slate-500 mt-1">
                Average win vs average loss
              </p>
            </div>
          )}

          {/* Open Positions */}
          <div>
            <h4 className="text-sm font-medium text-slate-400 mb-2">
              Open Positions
            </h4>
            <p className="text-xl font-bold text-slate-100">
              {trades.filter(t => t.status === 'open').length}
            </p>
            <p className="text-xs text-slate-500 mt-1">
              Currently active trades
            </p>
          </div>

          {/* Most Traded Symbol */}
          {trades.length > 0 && (
            <div>
              <h4 className="text-sm font-medium text-slate-400 mb-2">
                Most Traded Symbol
              </h4>
              <p className="text-xl font-bold text-slate-100">
                {getMostTradedSymbol(trades)}
              </p>
              <p className="text-xs text-slate-500 mt-1">
                Your most active symbol
              </p>
            </div>
          )}

          {/* Trading Frequency */}
          {trades.length > 1 && (
            <div>
              <h4 className="text-sm font-medium text-slate-400 mb-2">
                Trading Frequency
              </h4>
              <p className="text-xl font-bold text-slate-100">
                {calculateTradingFrequency(trades)}
              </p>
              <p className="text-xs text-slate-500 mt-1">
                Trades per day average
              </p>
            </div>
          )}
        </div>
      </motion.div>
      
      {/* Trade Distribution Charts */}
      <Suspense fallback={
        <div className="glass-card p-6">
          <div className="flex items-center justify-center h-64">
            <div className="w-8 h-8 border-2 border-green-500 border-t-transparent rounded-full animate-spin" />
          </div>
        </div>
      }>
        <TradeDistributionChart trades={trades} />
      </Suspense>
      
      {/* Performance Chart */}
      <motion.div
        className="glass-card p-6"
        variants={cardVariants}
        custom={settings}
      >
        <h3 className="text-lg font-semibold text-slate-100 mb-4">
          Performance Chart
        </h3>
        <Suspense fallback={
          <div className="flex items-center justify-center h-80">
            <div className="w-8 h-8 border-2 border-green-500 border-t-transparent rounded-full animate-spin" />
          </div>
        }>
          <PerformanceChart trades={trades} initialCapital={initialCapital} />
        </Suspense>
      </motion.div>
    </motion.div>
  );
};

// Helper functions
const getMostTradedSymbol = (trades: Trade[]): string => {
  const symbolCount = trades.reduce((acc, trade) => {
    acc[trade.symbol] = (acc[trade.symbol] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  return Object.entries(symbolCount)
    .sort(([, a], [, b]) => b - a)[0]?.[0] || 'N/A';
};

const calculateTradingFrequency = (trades: Trade[]): string => {
  if (trades.length < 2) return '0';
  
  const sortedTrades = [...trades].sort((a, b) => a.entryDate.getTime() - b.entryDate.getTime());
  const firstTrade = sortedTrades[0].entryDate;
  const lastTrade = sortedTrades[sortedTrades.length - 1].entryDate;
  
  const daysDiff = Math.max(1, Math.ceil((lastTrade.getTime() - firstTrade.getTime()) / (1000 * 60 * 60 * 24)));
  const frequency = trades.length / daysDiff;
  
  return frequency.toFixed(1);
};