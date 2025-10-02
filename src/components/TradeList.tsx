import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LayoutGrid } from 'lucide-react';
import { Trade } from '../types';
import { TradeCard } from './TradeCard';
import { containerVariants } from '../utils/animations';
import { useAnimationSettings } from '../hooks/useTheme';

interface TradeListProps {
  trades: Trade[];
  onEditTrade?: (trade: Trade) => void;
  onDeleteTrade?: (id: string) => void;
  loading?: boolean;
}

export const TradeList: React.FC<TradeListProps> = ({
  trades,
  onEditTrade,
  onDeleteTrade,
  loading = false
}) => {
  const { settings } = useAnimationSettings();

  if (loading) {
    return (
      <div className="space-y-4">
        {[...Array(3)].map((_, index) => (
          <motion.div
            key={index}
            className="glass-card p-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <div className="animate-pulse">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="h-6 bg-slate-700 rounded w-16"></div>
                  <div className="h-5 bg-slate-700 rounded w-12"></div>
                </div>
                <div className="h-5 bg-slate-700 rounded w-16"></div>
              </div>
              
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div className="space-y-2">
                  <div className="h-4 bg-slate-700 rounded w-24"></div>
                  <div className="h-4 bg-slate-700 rounded w-20"></div>
                </div>
                <div className="space-y-2">
                  <div className="h-4 bg-slate-700 rounded w-28"></div>
                  <div className="h-4 bg-slate-700 rounded w-24"></div>
                </div>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="h-4 bg-slate-700 rounded w-8"></div>
                <div className="h-6 bg-slate-700 rounded w-20"></div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    );
  }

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
            <LayoutGrid className="w-8 h-8 text-slate-500" />
          </div>
          <h3 className="text-lg font-medium text-slate-100 mb-2">
            No trades yet
          </h3>
          <p className="text-slate-400 mb-6">
            Start by adding your first trade using the form above. Track your performance and learn from your trading decisions.
          </p>
          <div className="grid grid-cols-2 gap-4 text-sm text-slate-500">
            <div className="glass-card p-3">
              <div className="font-medium mb-1">📈 Track Performance</div>
              <div>Monitor your P&L in real-time</div>
            </div>
            <div className="glass-card p-3">
              <div className="font-medium mb-1">📊 Analyze Trades</div>
              <div>Review your trading history</div>
            </div>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      className="space-y-4"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      custom={settings}
    >
      <AnimatePresence mode="popLayout">
        {trades.map((trade, index) => (
          <TradeCard
            key={trade.id}
            trade={trade}
            index={index}
            onEdit={onEditTrade}
            onDelete={onDeleteTrade}
          />
        ))}
      </AnimatePresence>

      {/* Performance Summary at the bottom */}
      {trades.length > 0 && (
        <motion.div
          className="glass-card p-4 mt-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: trades.length * 0.05 }}
        >
          <div className="text-center">
            <h4 className="text-sm font-medium text-green-400 mb-1">
              Quick Stats
            </h4>
            <div className="grid grid-cols-3 gap-4 text-sm">
              <div>
                <div className="text-green-400 font-bold">
                  {trades.length}
                </div>
                <div className="text-slate-400">Total Trades</div>
              </div>
              <div>
                <div className="text-blue-400 font-bold">
                  {trades.filter(t => t.status === 'open').length}
                </div>
                <div className="text-slate-400">Open</div>
              </div>
              <div>
                <div className="text-slate-400 font-bold">
                  {trades.filter(t => t.status === 'closed').length}
                </div>
                <div className="text-slate-400">Closed</div>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
};