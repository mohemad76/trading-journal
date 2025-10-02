import React from 'react';
import { motion } from 'framer-motion';
import { Search, Filter, SortAsc, SortDesc } from 'lucide-react';
import { FilterType, SortField, SortOrder } from '../types';
import { buttonVariants, inputVariants } from '../utils/animations';
import { useAnimationSettings } from '../hooks/useTheme';

interface FiltersProps {
  filter: FilterType;
  onFilterChange: (filter: FilterType) => void;
  sortField: SortField;
  sortOrder: SortOrder;
  onSortChange: (field: SortField) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  tradeCount: number;
}

const filterOptions: { value: FilterType; label: string; color: string }[] = [
  { value: 'all', label: 'All Trades', color: 'bg-slate-800/80 text-slate-300' },
  { value: 'open', label: 'Open', color: 'bg-blue-900/30 text-blue-400' },
  { value: 'closed', label: 'Closed', color: 'bg-slate-700 text-slate-300' },
  { value: 'profit', label: 'Profit', color: 'bg-green-900/30 text-green-400' },
  { value: 'loss', label: 'Loss', color: 'bg-red-900/30 text-red-400' },
];

const sortOptions: { value: SortField; label: string }[] = [
  { value: 'entryDate', label: 'Date' },
  { value: 'symbol', label: 'Symbol' },
  { value: 'pnl', label: 'P&L' },
  { value: 'quantity', label: 'Quantity' },
];

export const Filters: React.FC<FiltersProps> = ({
  filter,
  onFilterChange,
  sortField,
  sortOrder,
  onSortChange,
  searchQuery,
  onSearchChange,
  tradeCount
}) => {
  const { settings } = useAnimationSettings();

  return (
    <motion.div
      className="mb-6 space-y-4"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: 0.1 }}
    >
      {/* Search Bar */}
      <motion.div
        className="relative"
        variants={inputVariants}
        whileFocus="focus"
        custom={settings}
      >
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <Search className="h-5 w-5 text-slate-500" />
        </div>
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search trades by symbol, notes, or side..."
          className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-700/50
                     bg-slate-800/80 text-slate-100
                     focus:ring-2 focus:ring-green-500 focus:border-green-500
                     transition-all duration-180 ease-smooth backdrop-blur-sm"
        />
      </motion.div>

      {/* Filters and Sort Controls */}
      <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
        {/* Filter Buttons */}
        <div className="flex flex-wrap gap-2 items-center">
          <div className="flex items-center gap-2 text-sm text-slate-400 mr-2">
            <Filter className="w-4 h-4" />
            <span className="font-medium">Filter:</span>
          </div>
          
          {filterOptions.map((option) => (
            <motion.button
              key={option.value}
              onClick={() => onFilterChange(option.value)}
              className={`px-3 py-2 rounded-xl text-sm font-medium transition-all duration-180 backdrop-blur-sm
                         ${filter === option.value
                           ? 'ring-2 ring-green-500 ring-offset-2 ring-offset-slate-900'
                           : 'hover:scale-105'
                         } ${option.color}`}
              variants={buttonVariants}
              whileHover={filter !== option.value ? "hover" : undefined}
              whileTap="tap"
              custom={settings}
            >
              {option.label}
            </motion.button>
          ))}
        </div>

        {/* Sort Controls */}
        <div className="flex items-center gap-2">
          <span className="text-sm text-slate-400 font-medium">
            Sort by:
          </span>
          
          {sortOptions.map((option) => (
            <motion.button
              key={option.value}
              onClick={() => onSortChange(option.value)}
              className={`flex items-center gap-1 px-3 py-2 rounded-xl text-sm font-medium
                         transition-all duration-180 backdrop-blur-sm
                         ${sortField === option.value
                           ? 'bg-green-900/30 text-green-400'
                           : 'bg-slate-800/80 text-slate-400 hover:bg-slate-700/80'
                         }`}
              variants={buttonVariants}
              whileHover="hover"
              whileTap="tap"
              custom={settings}
            >
              {option.label}
              {sortField === option.value && (
                <motion.div
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.2 }}
                >
                  {sortOrder === 'asc' ? (
                    <SortAsc className="w-4 h-4" />
                  ) : (
                    <SortDesc className="w-4 h-4" />
                  )}
                </motion.div>
              )}
            </motion.button>
          ))}
        </div>
      </div>

      {/* Results Count */}
      <motion.div
        className="flex items-center justify-between text-sm text-slate-400"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        <span>
          {tradeCount === 0 ? 'No trades found' : 
           tradeCount === 1 ? '1 trade found' : 
           `${tradeCount} trades found`}
        </span>
        
        {(searchQuery || filter !== 'all') && (
          <motion.button
            onClick={() => {
              onSearchChange('');
              onFilterChange('all');
            }}
            className="text-green-400 hover:text-green-300
                       transition-colors duration-180 font-medium rounded-lg px-2 py-1
                       hover:bg-green-900/20 backdrop-blur-sm"
            variants={buttonVariants}
            whileHover="hover"
            whileTap="tap"
            custom={settings}
          >
            Clear filters
          </motion.button>
        )}
      </motion.div>
    </motion.div>
  );
};