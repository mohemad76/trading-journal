import React, { useState, memo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Edit3, Trash2, TrendingUp, TrendingDown, Calendar, DollarSign, Hash } from 'lucide-react';
import { Trade } from '../types';
import { calculatePnL, formatCurrency, formatDate } from '../utils/calculations';
import { cardVariants, buttonVariants } from '../utils/animations';
import { useAnimationSettings } from '../hooks/useTheme';

interface TradeCardProps {
  trade: Trade;
  onEdit?: (trade: Trade) => void;
  onDelete?: (id: string) => void;
  index?: number;
}

export const TradeCard: React.FC<TradeCardProps> = memo(({
  trade,
  onEdit,
  onDelete,
  index = 0
}) => {
  const { settings } = useAnimationSettings();
  const [showActions, setShowActions] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const pnl = calculatePnL(trade);
  const isProfit = pnl > 0;
  const isLoss = pnl < 0;
  const isOpen = trade.status === 'open';

  const getPnLColor = () => {
    if (isOpen) return 'text-blue-400';
    if (isProfit) return 'text-green-400';
    if (isLoss) return 'text-red-400';
    return 'text-slate-500';
  };

  const getPnLIcon = () => {
    if (isOpen) return null;
    return isProfit ? TrendingUp : TrendingDown;
  };

  const handleEdit = () => {
    onEdit?.(trade);
  };

  const handleDelete = () => {
    onDelete?.(trade.id);
  };

  const PnLIcon = getPnLIcon();

  return (
    <motion.div
      className="relative group"
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      whileHover={{ 
        scale: 1.02,
        transition: { duration: 0.2 }
      }}
      custom={settings}
      style={{
        animationDelay: `${index * (settings.stagger / 1000)}s`
      }}
      onHoverStart={() => {
        setIsHovered(true);
        setShowActions(true);
      }}
      onHoverEnd={() => {
        setIsHovered(false);
        setShowActions(false);
      }}
      layout
    >
      <div className="glass-card p-6 transition-all duration-300 ease-out">
        
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <span className="text-lg font-bold text-slate-100">
                {trade.symbol}
              </span>
              <span className={`px-2 py-1 rounded-full text-xs font-medium
                ${trade.side === 'buy' 
                  ? 'bg-green-900/30 text-green-400'
                  : 'bg-red-900/30 text-red-400'
                }`}>
                {trade.side.toUpperCase()}
              </span>
            </div>
          </div>

          <div className={`px-3 py-1 rounded-full text-xs font-medium
            ${isOpen 
              ? 'bg-blue-900/30 text-blue-400'
              : 'bg-slate-700 text-slate-300'
            }`}>
            {trade.status.toUpperCase()}
          </div>
        </div>

        {/* Trade Details */}
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm text-slate-400">
              <Hash className="w-4 h-4" />
              <span>Quantity: {trade.quantity}</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-slate-400">
              <DollarSign className="w-4 h-4" />
              <span>Entry: {formatCurrency(trade.entryPrice)}</span>
            </div>
            {trade.exitPrice && (
              <div className="flex items-center gap-2 text-sm text-slate-400">
                <DollarSign className="w-4 h-4" />
                <span>Exit: {formatCurrency(trade.exitPrice)}</span>
              </div>
            )}
          </div>

          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm text-slate-400">
              <Calendar className="w-4 h-4" />
              <span>{formatDate(trade.entryDate)}</span>
            </div>
            {trade.exitDate && (
              <div className="flex items-center gap-2 text-sm text-slate-400">
                <Calendar className="w-4 h-4" />
                <span>{formatDate(trade.exitDate)}</span>
              </div>
            )}
          </div>
        </div>

        {/* P&L */}
        <div className="flex items-center justify-between mb-4">
          <span className="text-sm font-medium text-slate-400">
            P&L:
          </span>
          <div className={`flex items-center gap-2 font-bold text-lg ${getPnLColor()}`}>
            {PnLIcon && <PnLIcon className="w-5 h-5" />}
            {isOpen ? (
              <span className="text-sm">Open Position</span>
            ) : (
              <motion.span
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.1 }}
              >
                {formatCurrency(pnl)}
              </motion.span>
            )}
          </div>
        </div>

        {/* Notes */}
        {trade.notes && (
          <div className="mb-4">
            <p className="text-sm text-slate-400 bg-slate-800/30 
                         rounded-lg p-3 border border-slate-700/50 backdrop-blur-sm">
              {trade.notes}
            </p>
          </div>
        )}

        {/* Commission */}
        {trade.commission && (
          <div className="text-xs text-slate-500 mb-4">
            Commission: {formatCurrency(trade.commission)}
          </div>
        )}

        {/* Action Buttons */}
        <AnimatePresence>
          {showActions && (onEdit || onDelete) && (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.95 }}
              transition={{ duration: getEffectiveDuration(160, settings) }}
              className="flex gap-2 pt-2 border-t border-slate-700/50"
            >
              {onEdit && (
                <motion.button
                  onClick={handleEdit}
                  className="flex-1 flex items-center justify-center gap-2 px-3 py-2
                             bg-slate-800/80 hover:bg-slate-700/80 text-slate-200
                             rounded-lg transition-colors duration-180 text-sm font-medium
                             backdrop-blur-sm"
                  variants={buttonVariants}
                  whileHover="hover"
                  whileTap="tap"
                  custom={settings}
                >
                  <Edit3 className="w-4 h-4" />
                  Edit
                </motion.button>
              )}
              
              {onDelete && (
                <motion.button
                  onClick={handleDelete}
                  className="flex-1 flex items-center justify-center gap-2 px-3 py-2
                             bg-red-900/20 hover:bg-red-900/30 text-red-400
                             rounded-lg transition-colors duration-180 text-sm font-medium
                             backdrop-blur-sm"
                  variants={buttonVariants}
                  whileHover="hover"
                  whileTap="tap"
                  custom={settings}
                >
                  <Trash2 className="w-4 h-4" />
                  Delete
                </motion.button>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
});

TradeCard.displayName = 'TradeCard';

// Add helper function that was missed in import
const getEffectiveDuration = (duration: number, settings: any): number => {
  if (!settings.enabled) return 0.01;
  return duration / 1000;
};