import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Save, TrendingUp, TrendingDown } from 'lucide-react';
import { Trade } from '../types';
import { calculatePnL, formatCurrency } from '../utils/calculations';
import { modalVariants, buttonVariants, inputVariants } from '../utils/animations';
import { useAnimationSettings } from '../hooks/useTheme';

interface EditTradeModalProps {
  trade: Trade;
  onSave: (id: string, updates: Partial<Trade>) => void;
  onClose: () => void;
}

export const EditTradeModal: React.FC<EditTradeModalProps> = ({
  trade,
  onSave,
  onClose
}) => {
  const { settings } = useAnimationSettings();
  const [formData, setFormData] = useState({
    symbol: trade.symbol,
    side: trade.side,
    quantity: trade.quantity.toString(),
    entryPrice: trade.entryPrice.toString(),
    exitPrice: trade.exitPrice?.toString() || '',
    notes: trade.notes || '',
    commission: trade.commission?.toString() || ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // Calculate P&L with proper types
  const pnl = calculatePnL({ 
    ...trade, 
    quantity: parseFloat(formData.quantity) || trade.quantity,
    entryPrice: parseFloat(formData.entryPrice) || trade.entryPrice,
    exitPrice: formData.exitPrice ? parseFloat(formData.exitPrice) : trade.exitPrice,
    commission: formData.commission ? parseFloat(formData.commission) : trade.commission
  });

  useEffect(() => {
    // Focus first input when modal opens
    const firstInput = document.querySelector('input');
    if (firstInput) {
      firstInput.focus();
    }

    // Close modal on Escape key
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [onClose]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.symbol || !formData.quantity || !formData.entryPrice) {
      return;
    }

    setIsSubmitting(true);

    try {
      const updates: Partial<Trade> = {
        symbol: formData.symbol.toUpperCase(),
        side: formData.side as 'buy' | 'sell',
        quantity: parseFloat(formData.quantity),
        entryPrice: parseFloat(formData.entryPrice),
        notes: formData.notes || undefined,
        commission: formData.commission ? parseFloat(formData.commission) : undefined
      };

      // Only include exit price if it's provided
      if (formData.exitPrice) {
        updates.exitPrice = parseFloat(formData.exitPrice);
        updates.exitDate = new Date();
        updates.status = 'closed';
      } else {
        updates.exitPrice = undefined;
        updates.exitDate = undefined;
        updates.status = 'open';
      }

      await onSave(trade.id, updates);
      onClose();
    } catch (error) {
      console.error('Error updating trade:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        />

        {/* Modal */}
        <motion.div
          className="flex min-h-full items-center justify-center p-4"
          variants={modalVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          custom={settings}
        >
          <motion.div
            className="relative glass-card w-full max-w-md"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-slate-700/50">
              <h2 className="text-xl font-bold text-slate-100">
                Edit Trade
              </h2>
              <button
                onClick={onClose}
                className="p-2 text-slate-400 hover:text-slate-200 
                           rounded-xl hover:bg-slate-800/50 
                           transition-colors duration-180 backdrop-blur-sm"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                {/* Symbol */}
                <motion.div variants={inputVariants} whileFocus="focus" custom={settings}>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    Symbol
                  </label>
                  <input
                    type="text"
                    value={formData.symbol}
                    onChange={(e) => handleInputChange('symbol', e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-slate-700/50
                               bg-slate-800/80 text-slate-100
                               focus:ring-2 focus:ring-green-500 focus:border-green-500
                               transition-all duration-180 ease-smooth backdrop-blur-sm"
                    required
                  />
                </motion.div>

                {/* Side */}
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    Side
                  </label>
                  <div className="flex gap-2">
                    {(['buy', 'sell'] as const).map((side) => (
                      <motion.button
                        key={side}
                        type="button"
                        onClick={() => handleInputChange('side', side)}
                        className={`flex-1 py-3 px-4 rounded-xl font-medium transition-all duration-180 backdrop-blur-sm
                                   ${formData.side === side
                                     ? 'bg-green-600 text-white shadow-md'
                                     : 'bg-slate-800/80 text-slate-300 hover:bg-slate-700/80'
                                   }`}
                        variants={buttonVariants}
                        whileHover="hover"
                        whileTap="tap"
                        custom={settings}
                      >
                        {side.toUpperCase()}
                      </motion.button>
                    ))}
                  </div>
                </div>

                {/* Quantity */}
                <motion.div variants={inputVariants} whileFocus="focus" custom={settings}>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    Quantity
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    value={formData.quantity}
                    onChange={(e) => handleInputChange('quantity', e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-slate-700/50
                               bg-slate-800/80 text-slate-100
                               focus:ring-2 focus:ring-green-500 focus:border-green-500
                               transition-all duration-180 ease-smooth backdrop-blur-sm"
                    required
                  />
                </motion.div>

                {/* Entry Price */}
                <motion.div variants={inputVariants} whileFocus="focus" custom={settings}>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    Entry Price
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    value={formData.entryPrice}
                    onChange={(e) => handleInputChange('entryPrice', e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-slate-700/50
                               bg-slate-800/80 text-slate-100
                               focus:ring-2 focus:ring-green-500 focus:border-green-500
                               transition-all duration-180 ease-smooth backdrop-blur-sm"
                    required
                  />
                </motion.div>

                {/* Exit Price */}
                <motion.div variants={inputVariants} whileFocus="focus" custom={settings}>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    Exit Price
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    value={formData.exitPrice}
                    onChange={(e) => handleInputChange('exitPrice', e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-slate-700/50
                               bg-slate-800/80 text-slate-100
                               focus:ring-2 focus:ring-green-500 focus:border-green-500
                               transition-all duration-180 ease-smooth backdrop-blur-sm"
                    placeholder="Optional"
                  />
                </motion.div>

                {/* Commission */}
                <motion.div variants={inputVariants} whileFocus="focus" custom={settings}>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    Commission
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    value={formData.commission}
                    onChange={(e) => handleInputChange('commission', e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-slate-700/50
                               bg-slate-800/80 text-slate-100
                               focus:ring-2 focus:ring-green-500 focus:border-green-500
                               transition-all duration-180 ease-smooth backdrop-blur-sm"
                    placeholder="Optional"
                  />
                </motion.div>
              </div>

              {/* Notes */}
              <motion.div variants={inputVariants} whileFocus="focus" custom={settings}>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Notes
                </label>
                <textarea
                  value={formData.notes}
                  onChange={(e) => handleInputChange('notes', e.target.value)}
                  rows={3}
                  className="w-full px-4 py-3 rounded-xl border border-slate-700/50
                             bg-slate-800/80 text-slate-100
                             focus:ring-2 focus:ring-green-500 focus:border-green-500
                             transition-all duration-180 ease-smooth resize-none backdrop-blur-sm"
                  placeholder="Trade reasoning, strategy, etc."
                />
              </motion.div>

              {/* P&L Preview */}
              <div className="p-4 glass-card rounded-xl">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-slate-400">
                    Projected P&L:
                  </span>
                  <div className={`font-bold text-lg ${pnl >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                    {formData.exitPrice ? (
                      <div className="flex items-center gap-1">
                        {pnl >= 0 ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                        {formatCurrency(pnl)}
                      </div>
                    ) : (
                      <span className="text-sm text-slate-500">Open Position</span>
                    )}
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-3 pt-2">
                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex-1 button-primary py-3 px-6 rounded-xl flex items-center justify-center gap-2 shadow-lg"
                  variants={buttonVariants}
                  whileHover={!isSubmitting ? "hover" : undefined}
                  whileTap={!isSubmitting ? "tap" : undefined}
                  custom={settings}
                >
                  <Save className="w-4 h-4" />
                  {isSubmitting ? 'Saving...' : 'Save Changes'}
                </motion.button>

                <motion.button
                  type="button"
                  onClick={onClose}
                  className="px-6 py-3 bg-slate-800/80 hover:bg-slate-700/80 text-slate-200
                             font-medium rounded-xl transition-all duration-220 ease-smooth backdrop-blur-sm"
                  variants={buttonVariants}
                  whileHover="hover"
                  whileTap="tap"
                  custom={settings}
                >
                  Cancel
                </motion.button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};