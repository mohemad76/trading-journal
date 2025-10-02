import React, { useState, useEffect, lazy, Suspense, ComponentType } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { Header } from './components/Header';
import { TradeForm } from './components/TradeForm';
import { TradeList } from './components/TradeList';
import { Filters } from './components/Filters';
import { ToastContainer } from './components/Toast';
import { useTrades, useTradeFiltering } from './hooks/useTrades';
import { useToast, useUndoableAction } from './hooks/useToast';
import { useTheme, useAnimationSettings } from './hooks/useTheme';
import { Trade } from './types';
import { exportTradesToCSV, downloadCSV } from './utils/calculations';
import { storage } from './utils/storage';

// Dynamically import heavy components
const Statistics = lazy(() => 
  import('./components/Statistics').then(module => ({ default: module.Statistics as ComponentType<any> }))
);
const EditTradeModal = lazy(() => 
  import('./components/EditTradeModal').then(module => ({ default: module.EditTradeModal as ComponentType<any> }))
);
const SettingsModal = lazy(() => 
  import('./components/SettingsModal').then(module => ({ default: module.SettingsModal as ComponentType<any> }))
);

function App() {
  const { theme } = useTheme();
  const { settings } = useAnimationSettings();
  const {
    trades,
    loading,
    error,
    addTrade,
    updateTrade,
    deleteTrade,
    restoreTrade,
    setError
  } = useTrades();

  const {
    filteredTrades,
    filter,
    setFilter,
    sortField,
    sortOrder,
    toggleSort,
    searchQuery,
    setSearchQuery
  } = useTradeFiltering(trades);

  const {
    toasts,
    removeToast,
    showSuccess,
    showError,
    showInfo
  } = useToast();

  const { executeWithUndo } = useUndoableAction<Trade>();

  const [editingTrade, setEditingTrade] = useState<Trade | null>(null);
  const [showSettings, setShowSettings] = useState(false);
  const [showStats, setShowStats] = useState(false);
  const [view, setView] = useState<'main' | 'stats'>('main');

  // Handle trade operations with animations and feedback
  const handleAddTrade = async (trade: Trade) => {
    try {
      await addTrade(trade);
      showSuccess('Trade added successfully!', {
        duration: 2000
      });
    } catch (err) {
      showError('Failed to add trade. Please try again.');
    }
  };

  const handleDeleteTrade = async (id: string) => {
    try {
      const deletedTrade = await deleteTrade(id);
      
      if (deletedTrade) {
        executeWithUndo(
          deletedTrade,
          () => {}, // Action already executed
          () => restoreTrade(deletedTrade),
          `Delete trade ${deletedTrade.symbol}`
        );

        showInfo('Trade deleted', {
          duration: 3500,
          action: {
            label: 'Undo',
            onClick: () => restoreTrade(deletedTrade)
          }
        });
      }
    } catch (err) {
      showError('Failed to delete trade. Please try again.');
    }
  };

  const handleEditTrade = (trade: Trade) => {
    setEditingTrade(trade);
  };

  const handleSaveEditedTrade = async (id: string, updates: Partial<Trade>) => {
    try {
      await updateTrade(id, updates);
      showSuccess('Trade updated successfully!');
    } catch (err) {
      showError('Failed to update trade. Please try again.');
    }
  };

  const handleCloseEditModal = () => {
    setEditingTrade(null);
  };

  const handleExport = () => {
    try {
      const csvContent = exportTradesToCSV(trades);
      const filename = `trading-journal-${new Date().toISOString().split('T')[0]}.csv`;
      downloadCSV(csvContent, filename);
      showSuccess('Data exported successfully!');
    } catch (err) {
      showError('Failed to export data. Please try again.');
    }
  };

  const handleImport = () => {
    // Create file input for import
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json,.csv';
    
    input.onchange = async (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (file) {
        try {
          const content = await file.text();
          
          if (file.name.endsWith('.json')) {
            // Import JSON data
            await storage.importData(content);
            // Refresh trades
            const savedTrades = await storage.getTrades();
            const tradesWithDates = savedTrades.map((trade: any) => ({
              ...trade,
              entryDate: new Date(trade.entryDate),
              exitDate: trade.exitDate ? new Date(trade.exitDate) : undefined,
            }));
            // In a real app, we'd update the state properly
            showSuccess(`Imported data from JSON! Please refresh the page to see changes.`);
          } else if (file.name.endsWith('.csv')) {
            // Parse CSV data
            const lines = content.split('\n');
            if (lines.length > 1) {
              const headers = lines[0].split(',').map(h => h.replace(/"/g, '').trim());
              const trades: Trade[] = [];
              
              for (let i = 1; i < lines.length; i++) {
                if (lines[i].trim()) {
                  const values = lines[i].split(',').map(v => v.replace(/"/g, '').trim());
                  const tradeData: any = {};
                  
                  headers.forEach((header, index) => {
                    tradeData[header] = values[index];
                  });
                  
                  // Create trade object
                  const trade: Trade = {
                    id: tradeData.ID || `trade_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
                    symbol: tradeData.Symbol || '',
                    side: (tradeData.Side === 'buy' || tradeData.Side === 'sell') ? tradeData.Side : 'buy',
                    quantity: parseFloat(tradeData['Quantity']) || 0,
                    entryPrice: parseFloat(tradeData['Entry Price']) || 0,
                    exitPrice: tradeData['Exit Price'] ? parseFloat(tradeData['Exit Price']) : undefined,
                    entryDate: tradeData['Entry Date'] ? new Date(tradeData['Entry Date']) : new Date(),
                    exitDate: tradeData['Exit Date'] ? new Date(tradeData['Exit Date']) : undefined,
                    status: tradeData.Status === 'closed' ? 'closed' : 'open',
                    commission: tradeData['Commission'] ? parseFloat(tradeData['Commission']) : undefined,
                    notes: tradeData['Notes'] || undefined
                  };
                  
                  trades.push(trade);
                }
              }
              
              // Add trades to storage
              for (const trade of trades) {
                await storage.addTrade(trade);
              }
              
              showSuccess(`Imported ${trades.length} trades from CSV! Please refresh the page to see changes.`);
            }
          }
        } catch (err) {
          console.error('Import error:', err);
          showError('Failed to import data. Please check the file format.');
        }
      }
    };
    
    input.click();
  };

  const handleShowStats = () => {
    setView('stats');
  };

  const handleShowSettings = () => {
    setShowSettings(true);
  };

  const handleCloseStats = () => {
    setView('main');
  };

  const handleShowStatsFromHeader = () => {
    setView('stats');
  };

  const handleCloseSettings = () => {
    setShowSettings(false);
  };

  const handleCloseSettingsAndRefresh = () => {
    setShowSettings(false);
    // Refresh the page to apply settings
    window.location.reload();
  };

  // Handle errors
  useEffect(() => {
    if (error) {
      showError(error);
      setError(null);
    }
  }, [error, showError, setError]);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeydown = (e: KeyboardEvent) => {
      // Cmd/Ctrl + N: New trade (focus form)
      if ((e.metaKey || e.ctrlKey) && e.key === 'n') {
        e.preventDefault();
        // Focus on add trade button or form
      }
      
      // Cmd/Ctrl + E: Export
      if ((e.metaKey || e.ctrlKey) && e.key === 'e') {
        e.preventDefault();
        handleExport();
      }
      
      // Cmd/Ctrl + D: Toggle theme
      if ((e.metaKey || e.ctrlKey) && e.key === 'd') {
        e.preventDefault();
        // toggleTheme(); // Would implement if exposed
      }
      
      // Escape: Close modals/stats
      if (e.key === 'Escape') {
        if (showStats) {
          handleCloseStats();
        } else if (showSettings) {
          handleCloseSettings();
        } else if (editingTrade) {
          handleCloseEditModal();
        }
      }
    };

    document.addEventListener('keydown', handleKeydown);
    return () => document.removeEventListener('keydown', handleKeydown);
  }, [showStats, showSettings, editingTrade]);

  return (
    <div className="min-h-screen bg-black text-slate-100 transition-all duration-500">
      
      {/* Header with glassmorphism effect */}
      <div className="sticky top-0 z-40 bg-slate-900/80 backdrop-blur-xl border-b border-slate-700/50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3">
          <Header
            onExport={handleExport}
            onImport={handleImport}
            onShowStats={handleShowStats}
            onShowSettings={handleShowSettings}
          />
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        <AnimatePresence mode="wait">
          {view === 'main' ? (
            <motion.div
              key="main"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
              className="space-y-6"
            >
              {/* Add Trade Form */}
              <div className="glass-card p-6">
                <TradeForm
                  onAddTrade={handleAddTrade}
                  onSuccess={() => {
                    // Scroll to top of trade list to see new trade
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                />
              </div>

              {/* Filters */}
              <div className="glass-card p-6">
                <Filters
                  filter={filter}
                  onFilterChange={setFilter}
                  sortField={sortField}
                  sortOrder={sortOrder}
                  onSortChange={toggleSort}
                  searchQuery={searchQuery}
                  onSearchChange={setSearchQuery}
                  tradeCount={filteredTrades.length}
                />
              </div>

              {/* Trade List */}
              <div className="glass-card p-6">
                <AnimatePresence mode="wait">
                  <TradeList
                    trades={filteredTrades}
                    loading={loading}
                    onEditTrade={handleEditTrade}
                    onDeleteTrade={handleDeleteTrade}
                  />
                </AnimatePresence>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="stats"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
              className="fixed inset-0 z-50 overflow-y-auto bg-black/90 backdrop-blur-xl"
            >
              <div className="sticky top-0 z-10 glass-card border-b border-slate-700/50">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
                  <h2 className="text-2xl font-bold text-slate-100">Trading Statistics</h2>
                  <button
                    onClick={handleCloseStats}
                    className="p-2 text-slate-400 hover:text-slate-200 
                               rounded-lg hover:bg-slate-800/50 
                               transition-colors duration-200 backdrop-blur-sm"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>
              </div>
              <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
                <Suspense fallback={
                  <div className="flex items-center justify-center h-64">
                    <div className="w-8 h-8 border-2 border-green-500 border-t-transparent rounded-full animate-spin" />
                  </div>
                }>
                  <Statistics trades={trades} />
                </Suspense>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Edit Trade Modal */}
        <AnimatePresence>
          {editingTrade && (
            <Suspense fallback={null}>
              <EditTradeModal
                trade={editingTrade}
                onSave={handleSaveEditedTrade}
                onClose={handleCloseEditModal}
              />
            </Suspense>
          )}
        </AnimatePresence>

        {/* Settings Modal */}
        <AnimatePresence>
          {showSettings && (
            <Suspense fallback={null}>
              <SettingsModal
                onClose={handleCloseSettingsAndRefresh}
              />
            </Suspense>
          )}
        </AnimatePresence>
      </main>

      {/* Toast Notifications */}
      <ToastContainer
        toasts={toasts}
        onRemove={removeToast}
      />

      {/* Global Loading Overlay */}
      <AnimatePresence>
        {loading && (
          <motion.div
            className="fixed inset-0 bg-black/20 backdrop-blur-sm z-50
                       flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="glass-card p-6"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
            >
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 border-2 border-green-500 border-t-transparent 
                               rounded-full animate-spin" />
                <span className="text-slate-100 font-medium">
                  Loading your trades...
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Accessibility Announcements */}
      <div
        aria-live="polite"
        aria-atomic="true"
        className="sr-only"
      >
        {toasts.length > 0 && toasts[toasts.length - 1].message}
      </div>
    </div>
  );
}

export default App;