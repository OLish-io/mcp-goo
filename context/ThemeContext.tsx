import React, { createContext, useContext, useState, useEffect } from 'react';

export type ThemeMode = 'light' | 'dark';
export type AccentColor = 'sky' | 'violet' | 'emerald' | 'amber' | 'rose';

interface ThemeContextType {
  mode: ThemeMode;
  accent: AccentColor;
  setMode: (mode: ThemeMode) => void;
  setAccent: (accent: AccentColor) => void;
  accentHex: string; // Current accent hex code for JS usage (e.g. charts)
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

const ACCENT_COLORS = {
  sky: { primary: '#0ea5e9', secondary: '#0284c7' },
  violet: { primary: '#8b5cf6', secondary: '#7c3aed' },
  emerald: { primary: '#10b981', secondary: '#059669' },
  amber: { primary: '#f59e0b', secondary: '#d97706' },
  rose: { primary: '#f43f5e', secondary: '#e11d48' },
};

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [mode, setMode] = useState<ThemeMode>(() => {
    return (localStorage.getItem('theme-mode') as ThemeMode) || 'dark';
  });
  const [accent, setAccent] = useState<AccentColor>(() => {
    return (localStorage.getItem('theme-accent') as AccentColor) || 'sky';
  });

  useEffect(() => {
    const root = document.documentElement;
    localStorage.setItem('theme-mode', mode);
    localStorage.setItem('theme-accent', accent);

    if (mode === 'dark') {
      root.style.setProperty('--bg-primary', '#0f172a'); // slate-900
      root.style.setProperty('--bg-secondary', '#1e293b'); // slate-800
      root.style.setProperty('--bg-tertiary', '#334155'); // slate-700
      root.style.setProperty('--text-primary', '#e2e8f0'); // slate-200
      root.style.setProperty('--text-secondary', '#94a3b8'); // slate-400
      root.style.setProperty('--border-color', '#334155'); // slate-700
    } else {
      root.style.setProperty('--bg-primary', '#f8fafc'); // slate-50
      root.style.setProperty('--bg-secondary', '#ffffff'); // white
      root.style.setProperty('--bg-tertiary', '#f1f5f9'); // slate-100
      root.style.setProperty('--text-primary', '#0f172a'); // slate-900
      root.style.setProperty('--text-secondary', '#64748b'); // slate-500
      root.style.setProperty('--border-color', '#e2e8f0'); // slate-200
    }

    const accentColors = ACCENT_COLORS[accent];
    root.style.setProperty('--accent-primary', accentColors.primary);
    root.style.setProperty('--accent-secondary', accentColors.secondary);

  }, [mode, accent]);

  return (
    <ThemeContext.Provider value={{ mode, accent, setMode, setAccent, accentHex: ACCENT_COLORS[accent].primary }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('useTheme must be used within a ThemeProvider');
  return context;
};