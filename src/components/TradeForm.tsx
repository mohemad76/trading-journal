import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Check, X } from 'lucide-react';
import { Trade } from '../types';
import { generateTradeId } from '../utils/calculations';
import { formVariants, buttonVariants, inputVariants } from '../utils/animations';
import { useAnimationSettings } from '../hooks/useTheme';

interface TradeFormProps {
  onAddTrade: (trade: Trade) => void;
  onSuccess?: () => void;
}

export const TradeForm: React.FC<TradeFormProps> = ({ onAddTrade, onSuccess }) => {
  const { settings } = useAnimationSettings();
  const [isExpanded, setIsExpanded] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    symbol: '',
    side: 'buy' as 'buy' | 'sell',
    quantity: '',
    entryPrice: '',
    exitPrice: '',
    notes: '',
    commission: ''
  });

  const formRef = useRef<HTMLFormElement>(null);

  const resetForm = () => {
    setFormData({
      symbol: '',
      side: 'buy',
      quantity: '',
      entryPrice: '',
      exitPrice: '',
      notes: '',
      commission: ''
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.symbol || !formData.quantity || !formData.entryPrice) {
      return;
    }

    setIsSubmitting(true);

    try {
      const trade: Trade = {
        id: generateTradeId(),
        symbol: formData.symbol.toUpperCase(),
        side: formData.side,
        quantity: parseFloat(formData.quantity),
        entryPrice: parseFloat(formData.entryPrice),
        exitPrice: formData.exitPrice ? parseFloat(formData.exitPrice) : undefined,
        entryDate: new Date(),
        exitDate: formData.exitPrice ? new Date() : undefined,
        status: formData.exitPrice ? 'closed' : 'open',
        notes: formData.notes || undefined,
        commission: formData.commission ? parseFloat(formData.commission) : undefined
      };

      await onAddTrade(trade);
      resetForm();
      setIsExpanded(false);
      onSuccess?.();
    } catch (error) {
      console.error('Error adding trade:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  if (!isExpanded) {
    return (
      <motion.div
        className="mb-8"
        variants={formVariants}
        initial="hidden"
        animate="visible"
        custom={settings}
      >
        <motion.button
          type="button"
          onClick={() => setIsExpanded(true)}
          className="w-full button-primary py-4 px-6 rounded-xl flex items-center justify-center gap-3 shadow-lg"
          variants={buttonVariants}
          whileHover="hover"
          whileTap="tap"
          custom={settings}
        >
          <Plus className="w-5 h-5" />
          Add New Trade
        </motion.button>
      </motion.div>
    );
  }

  return (
    <motion.div
      className="mb-8"
      variants={formVariants}
      initial="hidden"
      animate="visible"
      custom={settings}
    >
      <motion.div
        className="glass-card p-6"
        variants={formVariants}
        animate={isSubmitting ? "saving" : "saved"}
        custom={settings}
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-slate-100">
            Add New Trade
          </h2>
          <button
            type="button"
            onClick={() => {
              setIsExpanded(false);
              resetForm();
            }}
            className="p-2 text-slate-400 hover:text-slate-200 
                       rounded-xl hover:bg-slate-800/50 
                       transition-colors duration-180 backdrop-blur-sm"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form ref={formRef} onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Symbol */}
            <motion.div variants={inputVariants} whileFocus="focus" custom={settings}>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Symbol *
              </label>
              <input
                type="text"
                value={formData.symbol}
                onChange={(e) => handleInputChange('symbol', e.target.value)}
                placeholder="AAPL, TSLA, etc."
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
                Side *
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
                Quantity *
              </label>
              <input
                type="number"
                step="0.01"
                min="0"
                value={formData.quantity}
                onChange={(e) => handleInputChange('quantity', e.target.value)}
                placeholder="100"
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
                Entry Price *
              </label>
              <input
                type="number"
                step="0.01"
                min="0"
                value={formData.entryPrice}
                onChange={(e) => handleInputChange('entryPrice', e.target.value)}
                placeholder="150.00"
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
                placeholder="155.00 (optional)"
                className="w-full px-4 py-3 rounded-xl border border-slate-700/50
                           bg-slate-800/80 text-slate-100
                           focus:ring-2 focus:ring-green-500 focus:border-green-500
                           transition-all duration-180 ease-smooth backdrop-blur-sm"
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
                placeholder="5.00"
                className="w-full px-4 py-3 rounded-xl border border-slate-700/50
                           bg-slate-800/80 text-slate-100
                           focus:ring-2 focus:ring-green-500 focus:border-green-500
                           transition-all duration-180 ease-smooth backdrop-blur-sm"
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
              placeholder="Trade reasoning, strategy, etc."
              rows={3}
              className="w-full px-4 py-3 rounded-xl border border-slate-700/50
                         bg-slate-800/80 text-slate-100
                         focus:ring-2 focus:ring-green-500 focus:border-green-500
                         transition-all duration-180 ease-smooth resize-none backdrop-blur-sm"
            />
          </motion.div>

          {/* Submit Button */}
          <div className="flex gap-3 pt-2">
            <motion.button
              type="submit"
              disabled={isSubmitting || !formData.symbol || !formData.quantity || !formData.entryPrice}
              className="flex-1 button-primary py-3 px-6 rounded-xl flex items-center justify-center gap-2 shadow-lg"
              variants={buttonVariants}
              whileHover={!isSubmitting ? "hover" : undefined}
              whileTap={!isSubmitting ? "tap" : undefined}
              animate={isSubmitting ? "pulse" : "idle"}
              custom={settings}
            >
              <AnimatePresence mode="wait">
                {isSubmitting ? (
                  <motion.div
                    key="submitting"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    className="flex items-center gap-2"
                  >
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Saving...
                  </motion.div>
                ) : (
                  <motion.div
                    key="idle"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    className="flex items-center gap-2"
                  >
                    <Check className="w-4 h-4" />
                    Save Trade
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.button>

            <motion.button
              type="button"
              onClick={() => {
                setIsExpanded(false);
                resetForm();
              }}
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
  );
};