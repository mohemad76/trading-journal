import { useState, useEffect, useCallback } from 'react';
import { Trade, FilterType, SortField, SortOrder } from '../types';
import { storage } from '../utils/storage';
import { calculatePnL } from '../utils/calculations';

export const useTrades = () => {
  const [trades, setTrades] = useState<Trade[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Load trades from storage on mount
  useEffect(() => {
    const loadTrades = async () => {
      try {
        setLoading(true);
        const savedTrades = await storage.getTrades();
        // Convert date strings back to Date objects
        const tradesWithDates = savedTrades.map(trade => ({
          ...trade,
          entryDate: new Date(trade.entryDate),
          exitDate: trade.exitDate ? new Date(trade.exitDate) : undefined,
        }));
        setTrades(tradesWithDates);
      } catch (err) {
        setError('Failed to load trades');
        console.error('Error loading trades:', err);
      } finally {
        setLoading(false);
      }
    };

    loadTrades();
  }, []);

  const addTrade = useCallback(async (trade: Trade) => {
    try {
      setTrades(prev => [trade, ...prev]);
      await storage.addTrade(trade);
      setError(null);
    } catch (err) {
      setError('Failed to add trade');
      console.error('Error adding trade:', err);
      // Revert optimistic update
      setTrades(prev => prev.filter(t => t.id !== trade.id));
    }
  }, []);

  const updateTrade = useCallback(async (id: string, updates: Partial<Trade>) => {
    try {
      setTrades(prev => 
        prev.map(trade => 
          trade.id === id ? { ...trade, ...updates } : trade
        )
      );
      await storage.updateTrade(id, updates);
      setError(null);
    } catch (err) {
      setError('Failed to update trade');
      console.error('Error updating trade:', err);
      // Reload trades to revert optimistic update
      const savedTrades = await storage.getTrades();
      setTrades(savedTrades);
    }
  }, []);

  const deleteTrade = useCallback(async (id: string): Promise<Trade | null> => {
    try {
      const tradeToDelete = trades.find(t => t.id === id);
      if (!tradeToDelete) return null;

      setTrades(prev => prev.filter(trade => trade.id !== id));
      const deletedTrade = await storage.deleteTrade(id);
      setError(null);
      return deletedTrade;
    } catch (err) {
      setError('Failed to delete trade');
      console.error('Error deleting trade:', err);
      // Reload trades to revert optimistic update
      const savedTrades = await storage.getTrades();
      setTrades(savedTrades);
      return null;
    }
  }, [trades]);

  const restoreTrade = useCallback(async (trade: Trade) => {
    try {
      setTrades(prev => [trade, ...prev]);
      await storage.addTrade(trade);
      setError(null);
    } catch (err) {
      setError('Failed to restore trade');
      console.error('Error restoring trade:', err);
      setTrades(prev => prev.filter(t => t.id !== trade.id));
    }
  }, []);

  return {
    trades,
    loading,
    error,
    addTrade,
    updateTrade,
    deleteTrade,
    restoreTrade,
    setError
  };
};

export const useTradeFiltering = (trades: Trade[]) => {
  const [filter, setFilter] = useState<FilterType>('all');
  const [sortField, setSortField] = useState<SortField>('entryDate');
  const [sortOrder, setSortOrder] = useState<SortOrder>('desc');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredTrades = useCallback(() => {
    let filtered = [...trades];

    // Apply text search filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(trade =>
        trade.symbol.toLowerCase().includes(query) ||
        trade.notes?.toLowerCase().includes(query) ||
        trade.side.toLowerCase().includes(query)
      );
    }

    // Apply status/type filter
    switch (filter) {
      case 'open':
        filtered = filtered.filter(trade => trade.status === 'open');
        break;
      case 'closed':
        filtered = filtered.filter(trade => trade.status === 'closed');
        break;
      case 'profit':
        filtered = filtered.filter(trade => {
          if (trade.status === 'open') return false;
          return calculatePnL(trade) > 0;
        });
        break;
      case 'loss':
        filtered = filtered.filter(trade => {
          if (trade.status === 'open') return false;
          return calculatePnL(trade) < 0;
        });
        break;
      default:
        // 'all' - no additional filtering
        break;
    }

    // Apply sorting
    filtered.sort((a, b) => {
      let comparison = 0;

      switch (sortField) {
        case 'entryDate':
          comparison = a.entryDate.getTime() - b.entryDate.getTime();
          break;
        case 'symbol':
          comparison = a.symbol.localeCompare(b.symbol);
          break;
        case 'quantity':
          comparison = a.quantity - b.quantity;
          break;
        case 'pnl':
          comparison = calculatePnL(a) - calculatePnL(b);
          break;
        default:
          comparison = 0;
      }

      return sortOrder === 'asc' ? comparison : -comparison;
    });

    return filtered;
  }, [trades, filter, sortField, sortOrder, searchQuery]);

  const toggleSort = useCallback((field: SortField) => {
    if (sortField === field) {
      setSortOrder(prev => prev === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortOrder('desc');
    }
  }, [sortField]);

  return {
    filteredTrades: filteredTrades(),
    filter,
    setFilter,
    sortField,
    sortOrder,
    toggleSort,
    searchQuery,
    setSearchQuery
  };
};