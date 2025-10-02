import { useState, useEffect } from 'react';
import { Theme, AnimationSettings } from '../types';
import { storage } from '../utils/storage';
import { defaultAnimationSettings, prefersReducedMotion } from '../utils/animations';

export const useTheme = () => {
  const [theme, setTheme] = useState<Theme>('light');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadTheme = async () => {
      try {
        const savedTheme = await storage.getTheme();
        
        // Check system preference if no saved theme
        if (savedTheme === 'light') {
          const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
          const initialTheme = prefersDark ? 'dark' : 'light';
          setTheme(initialTheme);
        } else {
          setTheme(savedTheme);
        }
      } catch (error) {
        console.error('Error loading theme:', error);
        setTheme('light');
      } finally {
        setIsLoading(false);
      }
    };

    loadTheme();
  }, []);

  useEffect(() => {
    if (!isLoading) {
      // Apply theme to document with smooth transition
      const root = document.documentElement;
      
      // Add transition class for smooth theme switching
      root.classList.add('theme-transition');
      
      if (theme === 'dark') {
        root.classList.add('dark');
      } else {
        root.classList.remove('dark');
      }

      // Save theme to storage
      storage.saveTheme(theme).catch(console.error);
      
      // Remove transition class after animation completes
      setTimeout(() => {
        root.classList.remove('theme-transition');
      }, 300);
    }
  }, [theme, isLoading]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  return { theme, toggleTheme, isLoading };
};

export const useAnimationSettings = () => {
  const [settings, setSettings] = useState<AnimationSettings>(defaultAnimationSettings);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadSettings = async () => {
      try {
        const savedSettings = await storage.getAnimationSettings();
        
        // Disable animations if user prefers reduced motion
        if (prefersReducedMotion()) {
          savedSettings.enabled = false;
        }
        
        setSettings(savedSettings);
      } catch (error) {
        console.error('Error loading animation settings:', error);
        setSettings({
          ...defaultAnimationSettings,
          enabled: !prefersReducedMotion()
        });
      } finally {
        setIsLoading(false);
      }
    };

    loadSettings();
  }, []);

  const updateSettings = async (newSettings: Partial<AnimationSettings>) => {
    const updatedSettings = { ...settings, ...newSettings };
    setSettings(updatedSettings);
    
    try {
      await storage.saveAnimationSettings(updatedSettings);
    } catch (error) {
      console.error('Error saving animation settings:', error);
    }
  };

  const toggleAnimations = () => {
    updateSettings({ enabled: !settings.enabled });
  };

  return {
    settings,
    updateSettings,
    toggleAnimations,
    isLoading
  };
};

// Listen for system theme changes
export const useSystemTheme = () => {
  const [systemTheme, setSystemTheme] = useState<Theme>(
    window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  );

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    
    const handleChange = (e: MediaQueryListEvent) => {
      setSystemTheme(e.matches ? 'dark' : 'light');
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  return systemTheme;
};

// Listen for reduced motion changes
export const useReducedMotion = () => {
  const [reducedMotion, setReducedMotion] = useState(prefersReducedMotion());

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    
    const handleChange = (e: MediaQueryListEvent) => {
      setReducedMotion(e.matches);
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  return reducedMotion;
};