
// FIX: Error on line 66: Cannot find name 'Tab'. Add Tab to imports.
import { ViewId, ActivityBarItem, TreeItem, Log, User, ApiEndpoint, Tool, Tab } from './types';
import { LayoutDashboard, Wrench, CloudCog, Shield, GitCommitHorizontal, Settings, Sparkles } from './components/Icons';

export const ACTIVITY_BAR_ITEMS: ActivityBarItem[] = [
  { id: ViewId.MONITOR, label: 'Monitor', icon: LayoutDashboard },
  { id: ViewId.TOOLS, label: 'Tools', icon: Wrench },
  { id: ViewId.API, label: 'API Endpoints', icon: CloudCog },
  { id: ViewId.SECURITY, label: 'Security', icon: Shield },
  { id: ViewId.GIT, label: 'Git Control', icon: GitCommitHorizontal },
  { id: ViewId.AI_CHAT, label: 'AI Assistant', icon: Sparkles },
  { id: ViewId.SETTINGS, label: 'Settings', icon: Settings },
];

export const MOCK_TOOLS: Tool[] = [
    { id: 'tool-1', name: 'user-provisioner.tool', description: 'Provisions a new user in the system.', schema: { type: 'object', properties: { username: { type: 'string' }, email: { type: 'string' } }, required: ['username', 'email'] } },
    { id: 'tool-2', name: 'db-backup.tool', description: 'Creates a backup of the main database.', schema: { type: 'object', properties: { destination: { type: 'string', enum: ['s3', 'local'] } } } },
    { id: 'tool-3', name: 'cache-invalidator.tool', description: 'Invalidates a specific cache key.', schema: { type: 'object', properties: { cache_key: { type: 'string' } } } },
];

export const MOCK_APIS: ApiEndpoint[] = [
    { id: 'api-1', method: 'GET', path: '/api/v1/users', description: 'Retrieve a list of all users.' },
    { id: 'api-2', method: 'POST', path: '/api/v1/users', description: 'Create a new user.' },
    { id: 'api-3', method: 'GET', path: '/api/v1/users/{id}', description: 'Get a single user by ID.' },
    { id: 'api-4', method: 'PUT', path: '/api/v1/users/{id}', description: 'Update a user by ID.' },
    { id: 'api-5', method: 'DELETE', path: '/api/v1/users/{id}', description: 'Delete a user by ID.' },
    { id: 'api-6', method: 'GET', path: '/api/v1/health', description: 'Check the health status of the service.' },
];

export const SIDE_PANEL_TREE: Record<ViewId, TreeItem> = {
  [ViewId.MONITOR]: { id: 'monitor-root', name: 'Monitoring', type: 'folder', children: [
    { id: 'dashboard', name: 'Live Dashboard', type: 'file' },
  ]},
  [ViewId.TOOLS]: { id: 'tools-root', name: 'Tools', type: 'folder', children: MOCK_TOOLS.map(t => ({ id: t.id, name: t.name, type: 'tool' }))},
  [ViewId.API]: { id: 'api-root', name: 'API Endpoints', type: 'folder', children: MOCK_APIS.map(a => ({ id: a.id, name: `${a.method} ${a.path}`, type: 'api-endpoint' }))},
  [ViewId.SECURITY]: { id: 'security-root', name: 'Security', type: 'folder', children: [
    { id: 'users', name: 'User Management', type: 'file' },
    { id: 'audit-logs', name: 'Audit Logs', type: 'file' },
  ]},
  [ViewId.GIT]: { id: 'git-root', name: 'Git', type: 'folder', children: [
      { id: 'git-changes', name: 'Changes (12)', type: 'file'},
      { id: 'git-staged', name: 'Staged (3)', type: 'file'},
      { id: 'git-history', name: 'History', type: 'file'}
  ]},
  [ViewId.AI_CHAT]: { id: 'ai-root', name: 'AI Assistant', type: 'folder', children: [
      { id: 'new-chat', name: 'New Chat', type: 'file' }
  ]},
  [ViewId.SETTINGS]: { id: 'settings-root', name: 'Settings', type: 'folder', children: [
    { id: 'general-settings', name: 'General', type: 'file' },
    { id: 'workspace-settings', name: 'Workspace', type: 'file' },
  ]},
};

export const MOCK_LOGS: Log[] = [
    { id: 'log1', timestamp: new Date(Date.now() - 5000).toISOString(), level: 'INFO', message: 'Server started successfully on port 8080.', source: 'core-service' },
    { id: 'log2', timestamp: new Date(Date.now() - 4500).toISOString(), level: 'INFO', message: 'User "admin" logged in.', source: 'auth-service' },
    { id: 'log3', timestamp: new Date(Date.now() - 3200).toISOString(), level: 'DEBUG', message: 'Executing tool: user-provisioner', source: 'tool-runner' },
    { id: 'log4', timestamp: new Date(Date.now() - 2100).toISOString(), level: 'WARN', message: 'API endpoint /api/v1/legacy is deprecated.', source: 'api-gateway' },
    { id: 'log5', timestamp: new Date(Date.now() - 1500).toISOString(), level: 'ERROR', message: 'Failed to connect to database: Connection refused.', source: 'db-connector' },
    { id: 'log6', timestamp: new Date(Date.now() - 800).toISOString(), level: 'INFO', message: 'Health check passed for all services.', source: 'health-monitor' },
];

export const MOCK_USERS: User[] = [
    { id: 'user-1', username: 'a.nasser', email: 'a.nasser@mcp.dev', role: 'Admin', lastLogin: new Date(Date.now() - 3600000).toISOString(), status: 'Active' },
    { id: 'user-2', username: 's.ali', email: 's.ali@mcp.dev', role: 'Developer', lastLogin: new Date(Date.now() - 7200000).toISOString(), status: 'Active' },
    { id: 'user-3', username: 'f.hasan', email: 'f.hasan@mcp.dev', role: 'Developer', lastLogin: new Date(Date.now() - 86400000).toISOString(), status: 'Inactive' },
    { id: 'user-4', username: 'r.khan', email: 'r.khan@mcp.dev', role: 'Viewer', lastLogin: new Date(Date.now() - 172800000).toISOString(), status: 'Active' },
];

export const INITIAL_TAB: Tab = {
    id: 'welcome',
    title: 'Welcome to MCP C&C',
    type: 'welcome',
};