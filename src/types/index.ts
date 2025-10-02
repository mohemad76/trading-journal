export interface Trade {
  id: string;
  symbol: string;
  side: 'buy' | 'sell';
  quantity: number;
  entryPrice: number;
  exitPrice?: number;
  entryDate: Date;
  exitDate?: Date;
  notes?: string;
  status: 'open' | 'closed';
  commission?: number;
  tags?: string[];
}

export interface TradeStats {
  totalTrades: number;
  winningTrades: number;
  losingTrades: number;
  totalPnL: number;
  winRate: number;
  averageWin: number;
  averageLoss: number;
  largestWin: number;
  largestLoss: number;
}

export interface AnimationSettings {
  enabled: boolean;
  duration: {
    fast: number;
    normal: number;
    slow: number;
  };
  easing: string;
  stagger: number;
  spring?: {
    type: 'spring';
    stiffness: number;
    damping: number;
    mass: number;
  };
}

export type Theme = 'light' | 'dark';

export type FilterType = 'all' | 'open' | 'closed' | 'profit' | 'loss';

export type SortField = 'entryDate' | 'symbol' | 'pnl' | 'quantity';
export type SortOrder = 'asc' | 'desc';

export interface AppState {
  trades: Trade[];
  filter: FilterType;
  sortField: SortField;
  sortOrder: SortOrder;
  searchQuery: string;
  theme: Theme;
  animationSettings: AnimationSettings;
}