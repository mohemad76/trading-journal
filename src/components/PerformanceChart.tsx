import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, 
  ResponsiveContainer, ReferenceLine, Dot
} from 'recharts';
import { Trade } from '../types';
import { calculatePnL, formatDate } from '../utils/calculations';
import { cardVariants } from '../utils/animations';
import { useAnimationSettings } from '../hooks/useTheme';

interface PerformanceChartProps {
  trades: Trade[];
  initialCapital: number;
}

interface ChartDataPoint {
  date: string;
  balance: number;
  equity: number;
  tradeId?: string;
  symbol?: string;
  pnl?: number;
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: any[];
  label?: string;
}

const CustomTooltip: React.FC<CustomTooltipProps> = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="glass-card p-4">
        <p className="font-medium text-slate-100">{label}</p>
        <div className="mt-2 space-y-1">
          <p className="text-green-400">
            Balance: <span className="font-medium">${payload[0].value.toFixed(2)}</span>
          </p>
          <p className="text-emerald-400">
            Equity: <span className="font-medium">${payload[1].value.toFixed(2)}</span>
          </p>
          {payload[0].payload.symbol && (
            <p className="text-slate-400 text-sm">
              Trade: {payload[0].payload.symbol} ({payload[0].payload.pnl >= 0 ? '+' : ''}${payload[0].payload.pnl?.toFixed(2)})
            </p>
          )}
        </div>
      </div>
    );
  }
  return null;
};

const CustomDot = (props: any) => {
  const { cx, cy, payload } = props;
  
  if (!payload.symbol) return null;
  
  return (
    <Dot
      cx={cx}
      cy={cy}
      r={6}
      fill={payload.pnl >= 0 ? '#10B981' : '#EF4444'}
      stroke="#1e293b"
      strokeWidth={2}
      className="cursor-pointer"
    />
  );
};

export const PerformanceChart: React.FC<PerformanceChartProps> = ({ 
  trades, 
  initialCapital 
}) => {
  const { settings } = useAnimationSettings();
  const [dateRange, setDateRange] = useState<{ start: string; end: string }>({
    start: '',
    end: ''
  });

  // Process trades to create chart data
  const chartData = useMemo(() => {
    // Sort trades by entry date
    const sortedTrades = [...trades]
      .filter(trade => trade.status === 'closed')
      .sort((a, b) => a.entryDate.getTime() - b.entryDate.getTime());

    // Apply date range filter if set
    const filteredTrades = dateRange.start && dateRange.end 
      ? sortedTrades.filter(trade => {
          const tradeDate = trade.entryDate.toISOString().split('T')[0];
          return tradeDate >= dateRange.start && tradeDate <= dateRange.end;
        })
      : sortedTrades;

    // Calculate cumulative balance and equity
    const data: ChartDataPoint[] = [];
    let currentBalance = initialCapital;
    let currentEquity = initialCapital;

    // Add initial point
    data.push({
      date: 'Start',
      balance: initialCapital,
      equity: initialCapital
    });

    // Add data points for each closed trade
    filteredTrades.forEach((trade, index) => {
      const pnl = calculatePnL(trade);
      currentBalance += pnl;
      
      data.push({
        date: formatDate(trade.entryDate),
        balance: currentBalance,
        equity: currentEquity,
        tradeId: trade.id,
        symbol: trade.symbol,
        pnl: pnl
      });
    });

    return data;
  }, [trades, initialCapital, dateRange]);

  // Handle date range changes
  const handleStartDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setDateRange(prev => ({ ...prev, start: e.target.value }));
  };

  const handleEndDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setDateRange(prev => ({ ...prev, end: e.target.value }));
  };

  const resetDateRange = () => {
    setDateRange({ start: '', end: '' });
  };

  return (
    <motion.div
      className="glass-card p-6"
      variants={cardVariants}
      custom={settings}
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-6">
        <h3 className="text-xl font-bold text-slate-100 mb-4 md:mb-0">
          Performance Chart
        </h3>
        
        {/* Date Range Controls */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex items-center gap-2">
            <label className="text-sm text-slate-400">From:</label>
            <input
              type="date"
              value={dateRange.start}
              onChange={handleStartDateChange}
              className="px-3 py-1 rounded-xl border border-slate-700/50
                         bg-slate-800/80 text-slate-100
                         text-sm focus:ring-2 focus:ring-green-500 focus:border-green-500
                         backdrop-blur-sm"
            />
          </div>
          
          <div className="flex items-center gap-2">
            <label className="text-sm text-slate-400">To:</label>
            <input
              type="date"
              value={dateRange.end}
              onChange={handleEndDateChange}
              className="px-3 py-1 rounded-xl border border-slate-700/50
                         bg-slate-800/80 text-slate-100
                         text-sm focus:ring-2 focus:ring-green-500 focus:border-green-500
                         backdrop-blur-sm"
            />
          </div>
          
          {(dateRange.start || dateRange.end) && (
            <button
              onClick={resetDateRange}
              className="px-3 py-1 text-sm bg-slate-800/80 hover:bg-slate-700/80 text-slate-200
                         rounded-xl transition-colors duration-180 backdrop-blur-sm"
            >
              Reset
            </button>
          )}
        </div>
      </div>

      {/* Chart */}
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={chartData}
            margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
          >
            <CartesianGrid 
              strokeDasharray="3 3" 
              strokeOpacity={0.1} 
              vertical={false} 
            />
            <XAxis 
              dataKey="date" 
              tick={{ fontSize: 12, fill: '#94a3b8' }}
              tickMargin={10}
            />
            <YAxis 
              tick={{ fontSize: 12, fill: '#94a3b8' }}
              tickMargin={10}
              tickFormatter={(value) => `$${value.toFixed(0)}`}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend />
            <ReferenceLine 
              y={initialCapital} 
              stroke="#94a3b8" 
              strokeDasharray="3 3" 
              strokeWidth={1}
            />
            <Line
              type="monotone"
              dataKey="balance"
              stroke="#10B981"
              strokeWidth={3}
              dot={<CustomDot />}
              activeDot={{ r: 8, stroke: '#10B981', strokeWidth: 2, fill: '#1e293b' }}
              name="Balance"
              animationDuration={settings.duration.normal}
              animationEasing="ease-out"
            />
            <Line
              type="monotone"
              dataKey="equity"
              stroke="#059669"
              strokeWidth={3}
              dot={false}
              activeDot={{ r: 6, stroke: '#059669', strokeWidth: 2, fill: '#1e293b' }}
              name="Equity"
              animationDuration={settings.duration.normal}
              animationEasing="ease-out"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Chart Summary */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="glass-card p-4">
          <p className="text-sm text-green-400">Starting Balance</p>
          <p className="text-xl font-bold text-slate-100">
            ${initialCapital.toFixed(2)}
          </p>
        </div>
        
        <div className="glass-card p-4">
          <p className="text-sm text-emerald-400">Current Balance</p>
          <p className="text-xl font-bold text-slate-100">
            ${chartData.length > 0 ? chartData[chartData.length - 1].balance.toFixed(2) : initialCapital.toFixed(2)}
          </p>
        </div>
        
        <div className="glass-card p-4">
          <p className="text-sm text-slate-400">Total P&L</p>
          <p className="text-xl font-bold text-slate-100">
            ${chartData.length > 0 
              ? (chartData[chartData.length - 1].balance - initialCapital).toFixed(2) 
              : '0.00'}
          </p>
        </div>
      </div>
    </motion.div>
  );
};