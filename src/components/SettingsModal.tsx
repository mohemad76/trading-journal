import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Palette, Zap, Moon, Sun, Monitor, Play, Pause, RotateCcw } from 'lucide-react';
import { useTheme, useAnimationSettings } from '../hooks/useTheme';
import { AnimationSettings } from '../types';
import { modalVariants, buttonVariants, inputVariants } from '../utils/animations';

interface SettingsModalProps {
  onClose: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({ onClose }) => {
  const { theme, toggleTheme } = useTheme();
  const { settings, updateSettings } = useAnimationSettings();
  const [localSettings, setLocalSettings] = useState<AnimationSettings>(settings);

  useEffect(() => {
    setLocalSettings(settings);
  }, [settings]);

  const handleSave = () => {
    updateSettings(localSettings);
    onClose();
  };

  const handleReset = () => {
    setLocalSettings({
      enabled: true,
      duration: { fast: 180, normal: 280, slow: 360 },
      easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)',
      stagger: 50
    });
  };

  const updateDuration = (key: keyof AnimationSettings['duration'], value: number) => {
    setLocalSettings(prev => ({
      ...prev,
      duration: {
        ...prev.duration,
        [key]: value
      }
    }));
  };

  // Check system preference for theme
  const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        />

        {/* Modal */}
        <motion.div
          className="flex min-h-full items-center justify-center p-4"
          variants={modalVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          custom={settings}
        >
          <motion.div
            className="relative glass-card w-full max-w-lg"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-slate-700/50">
              <h2 className="text-xl font-bold text-slate-100 flex items-center gap-2">
                <Palette className="w-5 h-5" />
                Settings
              </h2>
              <button
                onClick={onClose}
                className="p-2 text-slate-400 hover:text-slate-200 
                           rounded-xl hover:bg-slate-800/50 
                           transition-colors duration-180 backdrop-blur-sm"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content */}
            <div className="p-6 space-y-6 max-h-[70vh] overflow-y-auto">
              {/* Theme Settings */}
              <section>
                <h3 className="text-lg font-semibold text-slate-100 mb-4 flex items-center gap-2">
                  <Moon className="w-5 h-5" />
                  Theme
                </h3>
                
                <div className="grid grid-cols-3 gap-3">
                  <motion.button
                    onClick={() => document.documentElement.classList.remove('dark')}
                    className={`p-4 rounded-xl border-2 flex flex-col items-center gap-2 transition-all backdrop-blur-sm
                      ${theme === 'light' 
                        ? 'border-green-500 bg-green-900/20' 
                        : 'border-slate-700 hover:border-slate-600'
                      }`}
                    variants={buttonVariants}
                    whileHover="hover"
                    whileTap="tap"
                    custom={settings}
                  >
                    <Sun className="w-6 h-6 text-slate-300" />
                    <span className="text-sm font-medium text-slate-300">Light</span>
                  </motion.button>
                  
                  <motion.button
                    onClick={() => document.documentElement.classList.add('dark')}
                    className={`p-4 rounded-xl border-2 flex flex-col items-center gap-2 transition-all backdrop-blur-sm
                      ${theme === 'dark' 
                        ? 'border-green-500 bg-green-900/20' 
                        : 'border-slate-700 hover:border-slate-600'
                      }`}
                    variants={buttonVariants}
                    whileHover="hover"
                    whileTap="tap"
                    custom={settings}
                  >
                    <Moon className="w-6 h-6 text-slate-300" />
                    <span className="text-sm font-medium text-slate-300">Dark</span>
                  </motion.button>
                  
                  <motion.button
                    onClick={toggleTheme}
                    className={`p-4 rounded-xl border-2 flex flex-col items-center gap-2 transition-all backdrop-blur-sm
                      ${theme === (systemPrefersDark ? 'dark' : 'light') 
                        ? 'border-green-500 bg-green-900/20' 
                        : 'border-slate-700 hover:border-slate-600'
                      }`}
                    variants={buttonVariants}
                    whileHover="hover"
                    whileTap="tap"
                    custom={settings}
                  >
                    <Monitor className="w-6 h-6 text-slate-300" />
                    <span className="text-sm font-medium text-slate-300">System</span>
                  </motion.button>
                </div>
              </section>

              {/* Animation Settings */}
              <section>
                <h3 className="text-lg font-semibold text-slate-100 mb-4 flex items-center gap-2">
                  <Zap className="w-5 h-5" />
                  Animations
                </h3>
                
                <div className="space-y-4">
                  {/* Animation Toggle */}
                  <div className="flex items-center justify-between p-4 glass-card rounded-xl">
                    <div>
                      <h4 className="font-medium text-slate-100 mb-1">Enable Animations</h4>
                      <p className="text-sm text-slate-400">
                        Toggle all animations on or off
                      </p>
                    </div>
                    <label className="switch">
                      <input
                        type="checkbox"
                        checked={localSettings.enabled}
                        onChange={() => setLocalSettings(prev => ({ ...prev, enabled: !prev.enabled }))}
                      />
                      <span className="slider"></span>
                    </label>
                  </div>
                  
                  {/* Animation Controls */}
                  {localSettings.enabled && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="space-y-4"
                    >
                      {/* Duration Settings */}
                      <div>
                        <h4 className="font-medium text-slate-100 mb-3">Animation Duration (ms)</h4>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                          <motion.div variants={inputVariants} whileFocus="focus" custom={settings}>
                            <label className="block text-sm text-slate-400 mb-1">Fast</label>
                            <input
                              type="number"
                              min="50"
                              max="500"
                              value={localSettings.duration.fast}
                              onChange={(e) => updateDuration('fast', parseInt(e.target.value) || 180)}
                              className="w-full px-3 py-2 rounded-xl border border-slate-700/50
                                         bg-slate-800/80 text-slate-100
                                         focus:ring-2 focus:ring-green-500 focus:border-green-500
                                         transition-all duration-180 ease-smooth backdrop-blur-sm"
                            />
                          </motion.div>
                          
                          <motion.div variants={inputVariants} whileFocus="focus" custom={settings}>
                            <label className="block text-sm text-slate-400 mb-1">Normal</label>
                            <input
                              type="number"
                              min="100"
                              max="1000"
                              value={localSettings.duration.normal}
                              onChange={(e) => updateDuration('normal', parseInt(e.target.value) || 280)}
                              className="w-full px-3 py-2 rounded-xl border border-slate-700/50
                                         bg-slate-800/80 text-slate-100
                                         focus:ring-2 focus:ring-green-500 focus:border-green-500
                                         transition-all duration-180 ease-smooth backdrop-blur-sm"
                            />
                          </motion.div>
                          
                          <motion.div variants={inputVariants} whileFocus="focus" custom={settings}>
                            <label className="block text-sm text-slate-400 mb-1">Slow</label>
                            <input
                              type="number"
                              min="200"
                              max="2000"
                              value={localSettings.duration.slow}
                              onChange={(e) => updateDuration('slow', parseInt(e.target.value) || 360)}
                              className="w-full px-3 py-2 rounded-xl border border-slate-700/50
                                         bg-slate-800/80 text-slate-100
                                         focus:ring-2 focus:ring-green-500 focus:border-green-500
                                         transition-all duration-180 ease-smooth backdrop-blur-sm"
                            />
                          </motion.div>
                        </div>
                      </div>
                      
                      {/* Stagger Settings */}
                      <div>
                        <h4 className="font-medium text-slate-100 mb-3">Stagger Delay (ms)</h4>
                        <motion.div variants={inputVariants} whileFocus="focus" custom={settings}>
                          <input
                            type="number"
                            min="10"
                            max="200"
                            value={localSettings.stagger}
                            onChange={(e) => setLocalSettings(prev => ({ 
                              ...prev, 
                              stagger: parseInt(e.target.value) || 50 
                            }))}
                            className="w-full px-3 py-2 rounded-xl border border-slate-700/50
                                       bg-slate-800/80 text-slate-100
                                       focus:ring-2 focus:ring-green-500 focus:border-green-500
                                       transition-all duration-180 ease-smooth backdrop-blur-sm"
                          />
                        </motion.div>
                      </div>
                    </motion.div>
                  )}
                </div>
              </section>
              
              {/* Preview Section */}
              <section>
                <h3 className="text-lg font-semibold text-slate-100 mb-4">Preview</h3>
                <div className="p-4 glass-card rounded-xl">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm font-medium text-slate-300">
                      Animation Preview
                    </span>
                    <div className="flex gap-2">
                      <motion.button
                        className="p-2 text-slate-400 hover:text-slate-200 rounded-lg hover:bg-slate-800/50 
                                   transition-colors duration-180 backdrop-blur-sm"
                        variants={buttonVariants}
                        whileHover="hover"
                        whileTap="tap"
                        custom={settings}
                      >
                        {localSettings.enabled ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                      </motion.button>
                    </div>
                  </div>
                  
                  <div className="flex gap-2">
                    {[1, 2, 3].map((i) => (
                      <motion.div
                        key={i}
                        className="w-12 h-12 bg-green-600 rounded-lg"
                        animate={localSettings.enabled ? {
                          scale: [1, 1.1, 1],
                          opacity: [0.7, 1, 0.7]
                        } : {}}
                        transition={{
                          duration: localSettings.duration.normal / 1000,
                          repeat: Infinity,
                          repeatType: "reverse",
                          delay: i * (localSettings.stagger / 1000)
                        }}
                      />
                    ))}
                  </div>
                </div>
              </section>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between p-6 border-t border-slate-700/50">
              <motion.button
                onClick={handleReset}
                className="flex items-center gap-2 px-4 py-2 text-slate-400 hover:text-slate-200 
                           rounded-xl hover:bg-slate-800/50 transition-colors duration-180 backdrop-blur-sm"
                variants={buttonVariants}
                whileHover="hover"
                whileTap="tap"
                custom={settings}
              >
                <RotateCcw className="w-4 h-4" />
                Reset Defaults
              </motion.button>
              
              <div className="flex gap-3">
                <motion.button
                  onClick={onClose}
                  className="px-4 py-2 bg-slate-800/80 hover:bg-slate-700/80 text-slate-200
                             font-medium rounded-xl transition-all duration-220 ease-smooth backdrop-blur-sm"
                  variants={buttonVariants}
                  whileHover="hover"
                  whileTap="tap"
                  custom={settings}
                >
                  Cancel
                </motion.button>
                
                <motion.button
                  onClick={handleSave}
                  className="button-ios"
                  variants={buttonVariants}
                  whileHover="hover"
                  whileTap="tap"
                  custom={settings}
                >
                  Save Settings
                </motion.button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};