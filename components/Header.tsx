import React, { useState, useEffect, useRef } from 'react';
import { Google, GitHub, UserCircle, LogOut, LifeBuoy, MessageSquare, MCPLogo, Terminal } from './Icons';

type User = {
  name: string;
  email: string;
  avatar: string;
};

interface HeaderProps {
  user: User | null;
  onLogin: () => void;
  onLogout: () => void;
  onToggleTerminal: () => void;
}

const UserMenu: React.FC<{ user: User; onLogout: () => void }> = ({ user, onLogout }) => {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <div className="relative" ref={menuRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-8 h-8 rounded-full overflow-hidden focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-main focus:ring-accent"
      >
        <img src={user.avatar} alt="User Avatar" className="w-full h-full object-cover" />
      </button>
      {isOpen && (
        <div className="absolute right-0 mt-2 w-56 bg-surface border border-surface-border rounded-md shadow-lg z-50">
          <div className="p-4 border-b border-surface-border">
            <p className="font-semibold text-main">{user.name}</p>
            <p className="text-sm text-surface-muted truncate">{user.email}</p>
          </div>
          <div className="p-2">
            <button
              onClick={() => {
                onLogout();
                setIsOpen(false);
              }}
              className="w-full flex items-center px-3 py-2 text-sm text-main rounded-md hover:bg-surface-hover"
            >
              <LogOut className="w-4 h-4 mr-3 text-surface-muted" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export const Header: React.FC<HeaderProps> = ({ user, onLogin, onLogout, onToggleTerminal }) => {
  return (
    <header className="flex-shrink-0 h-12 bg-main border-b border-surface-border flex items-center justify-between px-4 transition-colors duration-200">
      <div className="flex items-center space-x-4">
        <MCPLogo className="w-6 h-6 text-accent" />
        <h1 className="font-bold text-lg text-main hidden sm:block">MCP C&C</h1>
      </div>

      <div className="flex items-center space-x-2">
        <a href="#" title="GitHub Repository" className="p-2 rounded-lg text-surface-muted hover:bg-surface-hover hover:text-main">
            <GitHub className="w-5 h-5" />
        </a>
        <a href="#" title="Community Chat" className="p-2 rounded-lg text-surface-muted hover:bg-surface-hover hover:text-main">
            <MessageSquare className="w-5 h-5" />
        </a>
        <a href="#" title="Documentation" className="p-2 rounded-lg text-surface-muted hover:bg-surface-hover hover:text-main">
            <LifeBuoy className="w-5 h-5" />
        </a>
        <div className="w-px h-6 bg-surface-border mx-2"></div>
        <button onClick={onToggleTerminal} title="Toggle Terminal" className="p-2 rounded-lg text-surface-muted hover:bg-surface-hover hover:text-main">
            <Terminal className="w-5 h-5" />
        </button>
        {user ? (
          <UserMenu user={user} onLogout={onLogout} />
        ) : (
          <button
            onClick={onLogin}
            className="flex items-center px-3 py-1.5 bg-surface border border-surface-border rounded-md text-sm text-main hover:bg-surface-hover"
          >
            <Google className="w-4 h-4 mr-2" />
            Sign in
          </button>
        )}
      </div>
    </header>
  );
};