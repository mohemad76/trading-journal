import localforage from 'localforage';
import { Trade, AppState, Theme, AnimationSettings } from '../types';

// Configure localforage
localforage.config({
  name: 'TradingJournal',
  version: 1.0,
  storeName: 'trades_data',
  description: 'Trading journal data storage'
});

const KEYS = {
  TRADES: 'trades',
  THEME: 'theme',
  ANIMATION_SETTINGS: 'animationSettings',
  APP_STATE: 'appState',
  INITIAL_CAPITAL: 'initialCapital'
} as const;

export const storage = {
  // Trade operations
  async getTrades(): Promise<Trade[]> {
    try {
      const trades = await localforage.getItem<Trade[]>(KEYS.TRADES);
      return trades || [];
    } catch (error) {
      console.error('Error loading trades:', error);
      return [];
    }
  },

  async saveTrades(trades: Trade[]): Promise<void> {
    try {
      await localforage.setItem(KEYS.TRADES, trades);
    } catch (error) {
      console.error('Error saving trades:', error);
      throw error;
    }
  },

  async addTrade(trade: Trade): Promise<void> {
    try {
      const trades = await this.getTrades();
      const updatedTrades = [trade, ...trades];
      await this.saveTrades(updatedTrades);
    } catch (error) {
      console.error('Error adding trade:', error);
      throw error;
    }
  },

  async updateTrade(id: string, updates: Partial<Trade>): Promise<void> {
    try {
      const trades = await this.getTrades();
      const index = trades.findIndex(trade => trade.id === id);
      if (index === -1) throw new Error('Trade not found');
      
      trades[index] = { ...trades[index], ...updates };
      await this.saveTrades(trades);
    } catch (error) {
      console.error('Error updating trade:', error);
      throw error;
    }
  },

  async deleteTrade(id: string): Promise<Trade | null> {
    try {
      const trades = await this.getTrades();
      const index = trades.findIndex(trade => trade.id === id);
      if (index === -1) return null;
      
      const deletedTrade = trades[index];
      trades.splice(index, 1);
      await this.saveTrades(trades);
      return deletedTrade;
    } catch (error) {
      console.error('Error deleting trade:', error);
      throw error;
    }
  },

  // Theme operations
  async getTheme(): Promise<Theme> {
    try {
      const theme = await localforage.getItem<Theme>(KEYS.THEME);
      return theme || 'light';
    } catch (error) {
      console.error('Error loading theme:', error);
      return 'light';
    }
  },

  async saveTheme(theme: Theme): Promise<void> {
    try {
      await localforage.setItem(KEYS.THEME, theme);
    } catch (error) {
      console.error('Error saving theme:', error);
    }
  },

  // Animation settings
  async getAnimationSettings(): Promise<AnimationSettings> {
    try {
      const settings = await localforage.getItem<AnimationSettings>(KEYS.ANIMATION_SETTINGS);
      return settings || {
        enabled: true,
        duration: { fast: 180, normal: 280, slow: 360 },
        easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)',
        stagger: 50
      };
    } catch (error) {
      console.error('Error loading animation settings:', error);
      return {
        enabled: true,
        duration: { fast: 180, normal: 280, slow: 360 },
        easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)',
        stagger: 50
      };
    }
  },

  async saveAnimationSettings(settings: AnimationSettings): Promise<void> {
    try {
      await localforage.setItem(KEYS.ANIMATION_SETTINGS, settings);
    } catch (error) {
      console.error('Error saving animation settings:', error);
    }
  },

  // Export/Import operations
  async exportData(): Promise<string> {
    try {
      const trades = await this.getTrades();
      const theme = await this.getTheme();
      const animationSettings = await this.getAnimationSettings();
      
      const exportData = {
        trades,
        theme,
        animationSettings,
        exportDate: new Date().toISOString(),
        version: '1.0'
      };
      
      return JSON.stringify(exportData, null, 2);
    } catch (error) {
      console.error('Error exporting data:', error);
      throw error;
    }
  },

  async importData(jsonData: string): Promise<void> {
    try {
      const data = JSON.parse(jsonData);
      
      if (data.trades && Array.isArray(data.trades)) {
        await this.saveTrades(data.trades);
      }
      
      if (data.theme) {
        await this.saveTheme(data.theme);
      }
      
      if (data.animationSettings) {
        await this.saveAnimationSettings(data.animationSettings);
      }
    } catch (error) {
      console.error('Error importing data:', error);
      throw error;
    }
  },

  // Clear all data
  // Initial capital
  async getInitialCapital(): Promise<number> {
    try {
      const capital = await localforage.getItem<number>(KEYS.INITIAL_CAPITAL);
      return capital || 10000; // Default to $10,000
    } catch (error) {
      console.error('Error loading initial capital:', error);
      return 10000;
    }
  },

  async saveInitialCapital(capital: number): Promise<void> {
    try {
      await localforage.setItem(KEYS.INITIAL_CAPITAL, capital);
    } catch (error) {
      console.error('Error saving initial capital:', error);
      throw error;
    }
  },

  // Clear all data
  async clearAll(): Promise<void> {
    try {
      await localforage.clear();
    } catch (error) {
      console.error('Error clearing data:', error);
      throw error;
    }
  }
};