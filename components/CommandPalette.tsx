import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { Command } from '../types';
import { Search } from './Icons';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  commands: Command[];
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({ isOpen, onClose, commands }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredCommands = useMemo(() => {
    if (!searchTerm) return commands;
    return commands.filter(cmd => 
      cmd.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      cmd.category.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm, commands]);
  
  const handleCommandClick = (command: Command) => {
    command.action();
    onClose();
  }

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (e.key === 'Escape') {
      onClose();
    }
  }, [onClose]);

  useEffect(() => {
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
      setSearchTerm('');
    } else {
      window.removeEventListener('keydown', handleKeyDown);
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, handleKeyDown]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex justify-center items-start pt-20" onClick={onClose}>
      <div 
        className="w-full max-w-2xl bg-surface border border-surface-border rounded-lg shadow-2xl overflow-hidden" 
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center p-4 border-b border-surface-border">
          <Search className="w-5 h-5 text-surface-muted mr-3" />
          <input
            type="text"
            placeholder="Type a command or search..."
            className="w-full bg-transparent text-main placeholder-surface-muted focus:outline-none"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            autoFocus
          />
        </div>
        <div className="max-h-96 overflow-y-auto">
            {filteredCommands.length > 0 ? (
                filteredCommands.map(command => (
                    <div 
                        key={command.id} 
                        className="flex items-center justify-between p-3 cursor-pointer hover:bg-accent/20"
                        onClick={() => handleCommandClick(command)}
                    >
                        <div className="flex items-center">
                            <command.icon className="w-5 h-5 text-surface-muted mr-4"/>
                            <div>
                                <p className="text-main">{command.title}</p>
                            </div>
                        </div>
                        <span className="text-xs text-surface-muted">{command.category}</span>
                    </div>
                ))
            ) : (
                <p className="p-4 text-center text-surface-muted">No commands found.</p>
            )}
        </div>
      </div>
    </div>
  );
};