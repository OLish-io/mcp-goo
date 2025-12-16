
// FIX: Import ComponentType from react to resolve missing React namespace error.
import type { ComponentType } from 'react';

export enum ViewId {
  MONITOR = 'MONITOR',
  TOOLS = 'TOOLS',
  API = 'API',
  SECURITY = 'SECURITY',
  GIT = 'GIT',
  SETTINGS = 'SETTINGS',
  AI_CHAT = 'AI_CHAT',
}

export interface ActivityBarItem {
  id: ViewId;
  label: string;
  // FIX: Error on line 14: Cannot find namespace 'React'. Use imported ComponentType.
  icon: ComponentType<{ className?: string }>;
}

export interface TreeItem {
  id: string;
  name: string;
  type: 'folder' | 'tool' | 'api-endpoint' | 'file';
  children?: TreeItem[];
}

export type TabType = 'dashboard' | 'tool' | 'api' | 'security' | 'settings' | 'welcome' | 'ai-chat';

export interface Tab {
  id: string;
  title: string;
  type: TabType;
  data?: any;
}

export interface Log {
  id: string;
  timestamp: string;
  level: 'INFO' | 'WARN' | 'ERROR' | 'DEBUG';
  message: string;
  source: string;
}

export interface User {
  id: string;
  username: string;
  email: string;
  role: 'Admin' | 'Developer' | 'Viewer';
  lastLogin: string;
  status: 'Active' | 'Inactive';
}

export interface ApiEndpoint {
    id: string;
    method: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
    path: string;
    description: string;
}

export interface Tool {
    id: string;
    name: string;
    description: string;
    schema: object;
}

export interface Command {
  id: string;
  title: string;
  action: () => void;
  category: string;
  // FIX: Error on line 69: Cannot find namespace 'React'. Use imported ComponentType.
  icon: ComponentType<{ className?: string }>;
}