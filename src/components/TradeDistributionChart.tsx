import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { 
  PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, 
  Tooltip, Legend, ResponsiveContainer
} from 'recharts';
import { Trade } from '../types';
import { cardVariants } from '../utils/animations';
import { useAnimationSettings } from '../hooks/useTheme';

interface TradeDistributionChartProps {
  trades: Trade[];
}

interface DistributionData {
  name: string;
  value: number;
  color: string;
}

const COLORS = ['#10B981', '#059669', '#EF4444', '#F59E0B', '#8B5CF6', '#EC4899'];

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="glass-card p-3">
        <p className="font-medium text-slate-100">
          {payload[0].name}
        </p>
        <p className="text-sm text-slate-400">
          {payload[0].value} trades
        </p>
      </div>
    );
  }
  return null;
};

export const TradeDistributionChart: React.FC<TradeDistributionChartProps> = ({ trades }) => {
  const { settings } = useAnimationSettings();

  // Calculate buy/sell distribution
  const sideDistribution = useMemo(() => {
    const buyTrades = trades.filter(t => t.side === 'buy').length;
    const sellTrades = trades.filter(t => t.side === 'sell').length;
    
    return [
      { name: 'Buy', value: buyTrades, color: '#10B981' },
      { name: 'Sell', value: sellTrades, color: '#EF4444' }
    ].filter(item => item.value > 0);
  }, [trades]);

  // Calculate win/loss distribution
  const winLossDistribution = useMemo(() => {
    const winningTrades = trades.filter(t => {
      if (t.status === 'open') return false;
      const pnl = (t.exitPrice || 0) - t.entryPrice;
      return pnl > 0;
    }).length;
    
    const losingTrades = trades.filter(t => {
      if (t.status === 'open') return false;
      const pnl = (t.exitPrice || 0) - t.entryPrice;
      return pnl < 0;
    }).length;
    
    return [
      { name: 'Winning', value: winningTrades, color: '#10B981' },
      { name: 'Losing', value: losingTrades, color: '#EF4444' }
    ].filter(item => item.value > 0);
  }, [trades]);

  // Calculate most traded symbols
  const symbolDistribution = useMemo(() => {
    const symbolCount: Record<string, number> = {};
    
    trades.forEach(trade => {
      symbolCount[trade.symbol] = (symbolCount[trade.symbol] || 0) + 1;
    });
    
    return Object.entries(symbolCount)
      .map(([symbol, count], index) => ({
        name: symbol,
        value: count,
        color: COLORS[index % COLORS.length]
      }))
      .sort((a, b) => b.value - a.value)
      .slice(0, 5); // Top 5 symbols
  }, [trades]);

  if (trades.length === 0) {
    return null;
  }

  return (
    <motion.div
      className="glass-card p-6"
      variants={cardVariants}
      custom={settings}
    >
      <h3 className="text-lg font-semibold text-slate-100 mb-6">
        Trade Distribution
      </h3>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Buy/Sell Distribution */}
        <div>
          <h4 className="text-sm font-medium text-slate-400 mb-3 text-center">
            Buy vs Sell
          </h4>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={sideDistribution}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                  label={({ name, percent }: any) => `${name} ${(percent * 100).toFixed(0)}%`}
                >
                  {sideDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
        
        {/* Win/Loss Distribution */}
        <div>
          <h4 className="text-sm font-medium text-slate-400 mb-3 text-center">
            Win vs Loss
          </h4>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={winLossDistribution}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                  label={({ name, percent }: any) => `${name} ${(percent * 100).toFixed(0)}%`}
                >
                  {winLossDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
        
        {/* Symbol Distribution */}
        <div>
          <h4 className="text-sm font-medium text-slate-400 mb-3 text-center">
            Top Symbols
          </h4>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={symbolDistribution}
                margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" />
                <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#94a3b8' }} />
                <YAxis tick={{ fontSize: 12, fill: '#94a3b8' }} />
                <Tooltip content={<CustomTooltip />} />
                <Legend />
                <Bar dataKey="value" name="Trades">
                  {symbolDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </motion.div>
  );
};