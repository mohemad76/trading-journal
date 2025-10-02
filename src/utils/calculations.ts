import { Trade, TradeStats } from '../types';

export const calculatePnL = (trade: Trade): number => {
  if (!trade.exitPrice || trade.status === 'open') return 0;
  
  const quantity = trade.quantity;
  const commission = trade.commission || 0;
  
  if (trade.side === 'buy') {
    return (trade.exitPrice - trade.entryPrice) * quantity - commission;
  } else {
    return (trade.entryPrice - trade.exitPrice) * quantity - commission;
  }
};

export const calculateTradeStats = (trades: Trade[]): TradeStats => {
  const closedTrades = trades.filter(trade => trade.status === 'closed');
  const totalTrades = closedTrades.length;
  
  if (totalTrades === 0) {
    return {
      totalTrades: 0,
      winningTrades: 0,
      losingTrades: 0,
      totalPnL: 0,
      winRate: 0,
      averageWin: 0,
      averageLoss: 0,
      largestWin: 0,
      largestLoss: 0
    };
  }
  
  let totalPnL = 0;
  let winningTrades = 0;
  let losingTrades = 0;
  let totalWinAmount = 0;
  let totalLossAmount = 0;
  let largestWin = 0;
  let largestLoss = 0;
  
  closedTrades.forEach(trade => {
    const pnl = calculatePnL(trade);
    totalPnL += pnl;
    
    if (pnl > 0) {
      winningTrades++;
      totalWinAmount += pnl;
      largestWin = Math.max(largestWin, pnl);
    } else if (pnl < 0) {
      losingTrades++;
      totalLossAmount += Math.abs(pnl);
      largestLoss = Math.min(largestLoss, pnl);
    }
  });
  
  const winRate = (winningTrades / totalTrades) * 100;
  const averageWin = winningTrades > 0 ? totalWinAmount / winningTrades : 0;
  const averageLoss = losingTrades > 0 ? totalLossAmount / losingTrades : 0;
  
  return {
    totalTrades,
    winningTrades,
    losingTrades,
    totalPnL,
    winRate,
    averageWin,
    averageLoss,
    largestWin,
    largestLoss
  };
};

export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(amount);
};

export const formatPercentage = (value: number): string => {
  return `${value.toFixed(1)}%`;
};

export const generateTradeId = (): string => {
  return `trade_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
};

export const exportTradesToCSV = (trades: Trade[]): string => {
  const headers = [
    'ID',
    'Symbol',
    'Side',
    'Quantity',
    'Entry Price',
    'Exit Price',
    'Entry Date',
    'Exit Date',
    'Status',
    'P&L',
    'Commission',
    'Notes'
  ];
  
  const rows = trades.map(trade => [
    trade.id,
    trade.symbol,
    trade.side,
    trade.quantity.toString(),
    trade.entryPrice.toString(),
    trade.exitPrice?.toString() || '',
    trade.entryDate.toISOString(),
    trade.exitDate?.toISOString() || '',
    trade.status,
    calculatePnL(trade).toString(),
    trade.commission?.toString() || '0',
    trade.notes || ''
  ]);
  
  const csvContent = [headers, ...rows]
    .map(row => row.map(field => `"${field.replace(/"/g, '""')}"`).join(','))
    .join('\n');
  
  return csvContent;
};

export const downloadCSV = (csvContent: string, filename: string): void => {
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  
  if (link.download !== undefined) {
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', filename);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
};

export const formatDate = (date: Date): string => {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  }).format(date);
};

export const debounce = <T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void => {
  let timeout: number;
  return (...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = window.setTimeout(() => func(...args), wait);
  };
};