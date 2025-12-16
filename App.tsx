
import React, { useState, useCallback, useEffect } from 'react';
// FIX: Error on line 102: Cannot find name 'Log'. Add Log to imports.
import { ViewId, Tab, TreeItem, Command, Log } from './types';
import { ACTIVITY_BAR_ITEMS, SIDE_PANEL_TREE, MOCK_TOOLS, MOCK_APIS, MOCK_LOGS, INITIAL_TAB } from './constants';
import { TreeView } from './components/TreeView';
import { DashboardView } from './components/views/DashboardView';
import { ToolEditorView } from './components/views/ToolEditorView';
import { ApiTesterView } from './components/views/ApiTesterView';
import { SecurityView } from './components/views/SecurityView';
import { SettingsView } from './components/views/SettingsView';
import { AIChatView } from './components/views/AIChatView';
import { CommandPalette } from './components/CommandPalette';
import { Header } from './components/Header';
import { Terminal, List, X, Wrench, CloudCog, Shield, Settings, LayoutDashboard, Sparkles } from './components/Icons';

// --- Reusable Components defined outside App to prevent re-renders ---

const ActivityBar: React.FC<{ activeView: ViewId | null; onSelect: (id: ViewId) => void }> = ({ activeView, onSelect }) => (
  <div className="flex flex-col items-center w-16 py-4 bg-main border-r border-surface-border">
    {ACTIVITY_BAR_ITEMS.map(({ id, icon: Icon, label }) => (
      <button
        key={id}
        onClick={() => onSelect(id)}
        className={`w-10 h-10 flex items-center justify-center rounded-lg my-2 transition-colors ${activeView === id ? 'bg-accent/10 text-accent' : 'text-surface-muted hover:bg-surface-hover hover:text-main'}`}
        title={label}
      >
        <Icon className="w-6 h-6" />
      </button>
    ))}
  </div>
);

const SidePanel: React.FC<{ viewId: ViewId | null; isOpen: boolean; onSelectItem: (item: TreeItem) => void }> = ({ viewId, isOpen, onSelectItem }) => {
  if (!isOpen || !viewId) return null;
  const treeData = SIDE_PANEL_TREE[viewId];
  return (
    <div className="w-64 bg-surface/70 border-r border-surface-border overflow-y-auto">
      {treeData && <TreeView data={treeData} onSelect={onSelectItem} />}
    </div>
  );
};

const MainWorkspace: React.FC<{ tabs: Tab[]; activeTabId: string | null; onSelectTab: (id: string) => void; onCloseTab: (id: string) => void; }> = ({ tabs, activeTabId, onSelectTab, onCloseTab }) => {
  const activeTab = tabs.find(t => t.id === activeTabId);

  const renderTabContent = () => {
    if (!activeTab) return <WelcomeScreen/>;
    switch (activeTab.type) {
      case 'welcome':
        return <WelcomeScreen/>;
      case 'dashboard':
        return <DashboardView />;
      case 'tool':
        const tool = MOCK_TOOLS.find(t => t.id === activeTab.data.id);
        return tool ? <ToolEditorView tool={tool} /> : <div>Tool not found</div>;
      case 'api':
        const api = MOCK_APIS.find(a => a.id === activeTab.data.id);
        return api ? <ApiTesterView endpoint={api} /> : <div>API not found</div>;
      case 'security':
        return <SecurityView />;
      case 'settings':
        return <SettingsView />;
      case 'ai-chat':
        return <AIChatView />;
      default:
        return <div className="p-6">Content for {activeTab.title}</div>;
    }
  };
  
  return (
    <div className="flex-1 flex flex-col bg-main min-w-0 transition-colors duration-200">
      <div className="flex-shrink-0 bg-surface/50 border-b border-surface-border">
        <div className="flex items-center overflow-x-auto">
          {tabs.map(tab => (
            <div
              key={tab.id}
              onClick={() => onSelectTab(tab.id)}
              className={`flex items-center justify-between px-4 py-2 text-sm cursor-pointer border-r border-surface-border ${activeTabId === tab.id ? 'bg-main text-main font-medium border-t-2 border-t-accent' : 'text-surface-muted hover:bg-surface-hover'}`}
            >
              <span className="mr-4 whitespace-nowrap">{tab.title}</span>
              <button onClick={(e) => { e.stopPropagation(); onCloseTab(tab.id); }} className="p-1 rounded-full hover:bg-surface-hover hover:text-red-400">
                <X className="w-3 h-3" />
              </button>
            </div>
          ))}
        </div>
      </div>
      <div className="flex-grow overflow-auto">
        {renderTabContent()}
      </div>
    </div>
  );
};

const WelcomeScreen: React.FC = () => (
    <div className="w-full h-full flex items-center justify-center bg-main">
        <div className="text-center p-8">
            <h1 className="text-4xl font-bold text-main">MCP Command & Control</h1>
            <p className="text-surface-muted mt-2">Your integrated environment for server management.</p>
            <p className="mt-6 text-sm text-surface-muted/70">Select an item from the activity bar to begin.</p>
        </div>
    </div>
);


const BottomPanel: React.FC<{ isOpen: boolean; }> = ({ isOpen }) => {
  if (!isOpen) return null;

  const getLogLevelColor = (level: Log['level']) => {
    switch (level) {
      case 'ERROR': return 'text-red-500';
      case 'WARN': return 'text-amber-500';
      case 'INFO': return 'text-accent';
      case 'DEBUG': return 'text-surface-muted';
    }
  };

  return (
    <div className="h-64 bg-surface/70 border-t border-surface-border flex flex-col transition-colors duration-200">
      <div className="flex-shrink-0 flex items-center p-2 border-b border-surface-border">
          <button className="px-3 py-1 text-sm bg-surface-hover text-main rounded-md">LOGS</button>
          <button className="px-3 py-1 text-sm ml-2 rounded-md text-surface-muted hover:bg-surface-hover hover:text-main">CONSOLE</button>
      </div>
      <div className="flex-grow overflow-y-auto p-2 font-mono text-xs">
          {MOCK_LOGS.map(log => (
              <div key={log.id} className="flex items-start">
                  <span className="text-surface-muted mr-2">{new Date(log.timestamp).toLocaleTimeString()}</span>
                  <span className={`font-bold w-12 flex-shrink-0 ${getLogLevelColor(log.level)}`}>[{log.level}]</span>
                  <span className="text-surface-muted mr-2">[{log.source}]</span>
                  <span className="text-main">{log.message}</span>
              </div>
          ))}
      </div>
    </div>
  );
};

// --- Main App Component ---

type UserState = { name: string; email: string; avatar: string; } | null;

export default function App() {
  const [activeView, setActiveView] = useState<ViewId | null>(ViewId.MONITOR);
  const [isSidePanelOpen, setSidePanelOpen] = useState(true);
  const [isBottomPanelOpen, setBottomPanelOpen] = useState(true);
  const [openTabs, setOpenTabs] = useState<Tab[]>([INITIAL_TAB]);
  const [activeTabId, setActiveTabId] = useState<string | null>(INITIAL_TAB.id);
  const [isCommandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const [user, setUser] = useState<UserState>(null);

  const handleLogin = useCallback(() => {
    // Simulate a real auth flow
    setTimeout(() => {
        setUser({
            name: 'A. Nasser',
            email: 'a.nasser@mcp.dev',
            avatar: `https://ui-avatars.com/api/?name=A+Nasser&background=0ea5e9&color=fff`
        });
    }, 500);
  }, []);

  const handleLogout = useCallback(() => {
      setUser(null);
  }, []);


  const handleActivitySelect = (id: ViewId) => {
    if (activeView === id) {
      setSidePanelOpen(!isSidePanelOpen);
    } else {
      setActiveView(id);
      setSidePanelOpen(true);
    }
  };

  const openTab = useCallback((tab: Tab) => {
    if (!openTabs.find(t => t.id === tab.id)) {
      setOpenTabs(prev => {
          if(prev.length === 1 && prev[0].id === 'welcome') {
              return [tab];
          }
          return [...prev, tab];
      });
    }
    setActiveTabId(tab.id);
  }, [openTabs]);

  const handleSelectItem = (item: TreeItem) => {
    let newTab: Tab | null = null;
    switch(item.type) {
      case 'tool':
        const tool = MOCK_TOOLS.find(t => t.id === item.id);
        if (tool) newTab = { id: item.id, title: item.name, type: 'tool', data: tool };
        break;
      case 'api-endpoint':
        const api = MOCK_APIS.find(a => a.id === item.id);
        if(api) newTab = { id: item.id, title: api.method, type: 'api', data: api };
        break;
      case 'file':
        if (item.id === 'dashboard') newTab = { id: 'dashboard', title: 'Dashboard', type: 'dashboard' };
        if (item.id === 'users') newTab = { id: 'users', title: 'User Management', type: 'security' };
        if (item.id === 'general-settings') newTab = { id: 'settings', title: 'Settings', type: 'settings' };
        if (item.id === 'new-chat') newTab = { id: `chat-${Date.now()}`, title: 'AI Assistant', type: 'ai-chat' };
        break;
    }

    if (newTab) {
      openTab(newTab);
    }
  };

  const handleSelectTab = (id: string) => {
    setActiveTabId(id);
  };
  
  const handleCloseTab = (id: string) => {
    setOpenTabs(prev => {
      const newTabs = prev.filter(t => t.id !== id);
      if (activeTabId === id) {
        if (newTabs.length > 0) {
          setActiveTabId(newTabs[newTabs.length - 1].id);
        } else {
          setActiveTabId(INITIAL_TAB.id); // Go back to welcome
          if (openTabs.length > 1) { // If there was more than one tab
            setOpenTabs([INITIAL_TAB]);
          }
        }
      }
      if(newTabs.length === 0){
          return [INITIAL_TAB];
      }
      return newTabs;
    });
  };

  const commands = [
    { id: 'toggle_bottom_panel', title: 'Toggle Bottom Panel', action: () => setBottomPanelOpen(v => !v), category: 'View', icon: Terminal },
    { id: 'toggle_side_panel', title: 'Toggle Side Panel', action: () => setSidePanelOpen(v => !v), category: 'View', icon: List },
    ...MOCK_TOOLS.map(t => ({ id: `run_tool_${t.id}`, title: `Run Tool: ${t.name}`, action: () => handleSelectItem({ id: t.id, name: t.name, type: 'tool'}), category: 'Tools', icon: Wrench })),
    ...MOCK_APIS.map(a => ({ id: `test_api_${a.id}`, title: `Test API: ${a.method} ${a.path}`, action: () => handleSelectItem({ id: a.id, name: `${a.method} ${a.path}`, type: 'api-endpoint'}), category: 'API', icon: CloudCog })),
    { id: 'view_dashboard', title: 'View Dashboard', action: () => handleSelectItem({ id: 'dashboard', name: 'Dashboard', type: 'file' }), category: 'Monitoring', icon: LayoutDashboard },
    { id: 'manage_users', title: 'Manage Users', action: () => handleSelectItem({ id: 'users', name: 'User Management', type: 'file' }), category: 'Security', icon: Shield },
    { id: 'open_settings', title: 'Open Settings', action: () => handleSelectItem({ id: 'general-settings', name: 'Settings', type: 'file' }), category: 'Settings', icon: Settings },
    { id: 'open_chat', title: 'New AI Chat', action: () => handleSelectItem({ id: 'new-chat', name: 'New Chat', type: 'file' }), category: 'AI', icon: Sparkles },
  ] as Command[];
  
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
        if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
            e.preventDefault();
            setCommandPaletteOpen(v => !v);
        }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <>
      <CommandPalette isOpen={isCommandPaletteOpen} onClose={() => setCommandPaletteOpen(false)} commands={commands} />
      <div className="h-screen w-screen flex flex-col bg-main text-main transition-colors duration-200">
        <Header 
          user={user} 
          onLogin={handleLogin} 
          onLogout={handleLogout} 
          onToggleTerminal={() => setBottomPanelOpen(v => !v)}
        />
        <div className="flex-grow flex min-h-0">
          <ActivityBar activeView={activeView} onSelect={handleActivitySelect} />
          <SidePanel isOpen={isSidePanelOpen} viewId={activeView} onSelectItem={handleSelectItem} />
          <MainWorkspace tabs={openTabs} activeTabId={activeTabId} onSelectTab={handleSelectTab} onCloseTab={handleCloseTab} />
        </div>
        <BottomPanel isOpen={isBottomPanelOpen} />
        <div className="flex-shrink-0 h-6 bg-main border-t border-surface-border flex items-center justify-between px-4 text-xs text-surface-muted">
            <div>MCP C&C v1.0.0</div>
            <div className="flex items-center space-x-4">
                <span>UTF-8</span>
                <span>Ready</span>
                <button onClick={() => setCommandPaletteOpen(true)} className="hover:text-main">Cmd+K</button>
            </div>
        </div>
      </div>
    </>
  );
}