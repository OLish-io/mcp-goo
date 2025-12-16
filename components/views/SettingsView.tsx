import React from 'react';
import { useTheme, ThemeMode, AccentColor } from '../../context/ThemeContext';

export const SettingsView: React.FC = () => {
  const { mode, setMode, accent, setAccent } = useTheme();

  const themes: { id: ThemeMode; label: string }[] = [
    { id: 'dark', label: 'Dark Mode' },
    { id: 'light', label: 'Light Mode' },
  ];

  const accents: { id: AccentColor; color: string; label: string }[] = [
    { id: 'sky', color: '#0ea5e9', label: 'Sky' },
    { id: 'violet', color: '#8b5cf6', label: 'Violet' },
    { id: 'emerald', color: '#10b981', label: 'Emerald' },
    { id: 'amber', color: '#f59e0b', label: 'Amber' },
    { id: 'rose', color: '#f43f5e', label: 'Rose' },
  ];

  return (
    <div className="p-8 max-w-4xl mx-auto h-full overflow-y-auto text-main">
      <h1 className="text-3xl font-bold mb-8">Settings</h1>

      <div className="mb-12">
        <h2 className="text-xl font-semibold mb-4 border-b border-surface-border pb-2">Appearance</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h3 className="text-sm font-medium text-surface-muted mb-3 uppercase tracking-wider">Theme</h3>
            <div className="grid grid-cols-2 gap-4">
              {themes.map((theme) => (
                <button
                  key={theme.id}
                  onClick={() => setMode(theme.id)}
                  className={`p-4 rounded-lg border-2 flex items-center justify-center transition-all ${
                    mode === theme.id
                      ? 'border-accent bg-accent/10 text-accent font-semibold'
                      : 'border-surface-border bg-surface hover:border-surface-muted'
                  }`}
                >
                  {theme.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-medium text-surface-muted mb-3 uppercase tracking-wider">Accent Color</h3>
            <div className="flex space-x-4">
              {accents.map((acc) => (
                <button
                  key={acc.id}
                  onClick={() => setAccent(acc.id)}
                  className={`w-10 h-10 rounded-full border-2 transition-all flex items-center justify-center ${
                    accent === acc.id ? 'border-main scale-110 ring-2 ring-accent' : 'border-transparent hover:scale-105'
                  }`}
                  style={{ backgroundColor: acc.color }}
                  title={acc.label}
                >
                  {accent === acc.id && (
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div>
        <h2 className="text-xl font-semibold mb-4 border-b border-surface-border pb-2">About</h2>
        <div className="bg-surface rounded-lg border border-surface-border p-6">
            <p className="mb-2"><strong>MCP Command & Control</strong></p>
            <p className="text-surface-muted text-sm mb-4">Version 1.0.0</p>
            <p className="text-sm">
                A hyper-advanced, fully customizable Command & Control interface for server management.
            </p>
        </div>
      </div>
    </div>
  );
};