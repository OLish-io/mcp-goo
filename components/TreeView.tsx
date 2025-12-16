import React, { useState } from 'react';
import { TreeItem } from '../types';
import { Folder, File, ChevronRight, Wrench, CloudCog } from './Icons';

interface TreeViewProps {
  item: TreeItem;
  onSelect: (item: TreeItem) => void;
  level?: number;
}

const TreeViewItem: React.FC<TreeViewProps> = ({ item, onSelect, level = 0 }) => {
  const [isOpen, setIsOpen] = useState(true);

  const isFolder = item.children && item.children.length > 0;

  const handleToggle = () => {
    if (isFolder) {
      setIsOpen(!isOpen);
    }
  };

  const handleClick = () => {
    if (!isFolder) {
      onSelect(item);
    } else {
        handleToggle();
    }
  };

  const Icon = () => {
    switch (item.type) {
      case 'folder':
        return <Folder className="w-4 h-4 text-accent" />;
      case 'tool':
        return <Wrench className="w-4 h-4 text-amber-500" />;
      case 'api-endpoint':
        return <CloudCog className="w-4 h-4 text-purple-500" />;
      default:
        return <File className="w-4 h-4 text-surface-muted" />;
    }
  };

  return (
    <div style={{ paddingLeft: `${level * 16}px` }}>
      <div
        className="flex items-center p-1 rounded-md cursor-pointer hover:bg-surface-hover text-surface-muted hover:text-main transition-colors"
        onClick={handleClick}
      >
        {isFolder ? (
          <ChevronRight className={`w-4 h-4 mr-1 transition-transform ${isOpen ? 'rotate-90' : ''}`} />
        ) : (
          <div className="w-4 h-4 mr-1" /> // Spacer
        )}
        <Icon />
        <span className="ml-2 text-sm truncate">{item.name}</span>
      </div>
      {isFolder && isOpen && (
        <div>
          {item.children?.map((child) => (
            <TreeViewItem key={child.id} item={child} onSelect={onSelect} level={level + 1} />
          ))}
        </div>
      )}
    </div>
  );
};

export const TreeView: React.FC<{ data: TreeItem, onSelect: (item: TreeItem) => void }> = ({ data, onSelect }) => {
  return (
    <div className="p-2 text-main">
      <div className="px-1 py-2 text-xs font-bold tracking-wider uppercase text-surface-muted">{data.name}</div>
      {data.children?.map(item => (
        <TreeViewItem key={item.id} item={item} onSelect={onSelect} />
      ))}
    </div>
  );
};