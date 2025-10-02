import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sun, Moon, Settings, Download, Upload, BarChart3 } from 'lucide-react';
import { useTheme, useAnimationSettings } from '../hooks/useTheme';
import { buttonVariants, iconVariants } from '../utils/animations';

interface HeaderProps {
  onExport?: () => void;
  onImport?: () => void;
  onShowStats?: () => void;
  onShowSettings?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  onExport,
  onImport,
  onShowStats,
  onShowSettings
}) => {
  const { theme, toggleTheme, isLoading: themeLoading } = useTheme();
  const { settings } = useAnimationSettings();

  return (
    <motion.header
      className="sticky top-0 z-40 bg-slate-900/80 backdrop-blur-xl
                 border-b border-slate-700/50"
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo/Title */}
          <motion.div
            className="flex items-center gap-3"
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
          >
            <div className="w-8 h-8 bg-gradient-to-br from-green-600 to-emerald-700 rounded-lg
                           flex items-center justify-center">
              <BarChart3 className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-100">
                Trading Journal
              </h1>
              <p className="text-xs text-slate-400 -mt-1">
                Professional Trade Tracking
              </p>
            </div>
          </motion.div>

          {/* Actions */}
          <motion.div
            className="flex items-center gap-2"
            initial={{ x: 20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            {/* Statistics Button */}
            {onShowStats && (
              <motion.button
                onClick={onShowStats}
                className="p-2 text-slate-400 hover:text-slate-200 rounded-xl hover:bg-slate-800/50 
                           transition-colors duration-180 backdrop-blur-sm"
                variants={buttonVariants}
                whileHover="hover"
                whileTap="tap"
                custom={settings}
                title="View Statistics"
              >
                <BarChart3 className="w-5 h-5" />
              </motion.button>
            )}

            {/* Export Button */}
            {onExport && (
              <motion.button
                onClick={onExport}
                className="p-2 text-slate-400 hover:text-slate-200 rounded-xl hover:bg-slate-800/50 
                           transition-colors duration-180 backdrop-blur-sm"
                variants={buttonVariants}
                whileHover="hover"
                whileTap="tap"
                custom={settings}
                title="Export Data"
              >
                <Download className="w-5 h-5" />
              </motion.button>
            )}

            {/* Import Button */}
            {onImport && (
              <motion.button
                onClick={onImport}
                className="p-2 text-slate-400 hover:text-slate-200 rounded-xl hover:bg-slate-800/50 
                           transition-colors duration-180 backdrop-blur-sm"
                variants={buttonVariants}
                whileHover="hover"
                whileTap="tap"
                custom={settings}
                title="Import Data"
              >
                <Upload className="w-5 h-5" />
              </motion.button>
            )}

            {/* Settings Button */}
            {onShowSettings && (
              <motion.button
                onClick={onShowSettings}
                className="p-2 text-slate-400 hover:text-slate-200 rounded-xl hover:bg-slate-800/50 
                           transition-colors duration-180 backdrop-blur-sm"
                variants={buttonVariants}
                whileHover="hover"
                whileTap="tap"
                custom={settings}
                title="Settings"
              >
                <Settings className="w-5 h-5" />
              </motion.button>
            )}

            {/* Theme Toggle */}
            <motion.button
              onClick={toggleTheme}
              disabled={themeLoading}
              className="p-2 text-slate-400 hover:text-slate-200 rounded-xl hover:bg-slate-800/50 
                         transition-colors duration-180 backdrop-blur-sm
                         disabled:opacity-50 disabled:cursor-not-allowed"
              variants={buttonVariants}
              whileHover={!themeLoading ? "hover" : undefined}
              whileTap={!themeLoading ? "tap" : undefined}
              custom={settings}
              title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            >
              <AnimatePresence mode="wait">
                {theme === 'light' ? (
                  <motion.div
                    key="sun"
                    variants={iconVariants}
                    initial="hidden"
                    animate="visible"
                    exit="hidden"
                    custom={settings}
                  >
                    <Sun className="w-5 h-5" />
                  </motion.div>
                ) : (
                  <motion.div
                    key="moon"
                    variants={iconVariants}
                    initial="hidden"
                    animate="visible"
                    exit="hidden"
                    custom={settings}
                  >
                    <Moon className="w-5 h-5" />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.button>
          </motion.div>
        </div>
      </div>
    </motion.header>
  );
};