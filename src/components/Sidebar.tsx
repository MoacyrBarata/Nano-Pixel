import React from 'react';
import { 
  LayoutGrid, 
  Brush, 
  SquareStack, 
  Settings
} from 'lucide-react';
import { cn } from '../lib/utils';

interface SidebarProps {
  onNavigate: (view: 'canvas' | 'settings' | 'editor') => void;
  currentView: 'canvas' | 'settings' | 'editor';
}

export function Sidebar({ onNavigate, currentView }: SidebarProps) {
  const menuItems = [
    { icon: LayoutGrid, label: 'Gallery', id: 'gallery' },
    { icon: Brush, label: 'Canvas', id: 'canvas' },
    { icon: SquareStack, label: 'Sprite Editor', id: 'editor' },
    { icon: Settings, label: 'Settings', id: 'settings' },
  ];

  return (
    <aside className="w-64 bg-background flex flex-col p-4 space-y-8 z-40 shadow-[10px_0_30px_rgba(0,0,0,0.5)] border-r border-white/5 pt-6 h-full">
      <div className="flex items-center gap-3 px-2">
        <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
          <Brush className="text-on-primary w-5 h-5 fill-current" />
        </div>
        <div>
          <p className="text-lg font-bold text-on-surface leading-none">Nano Pixel</p>
          <p className="text-[10px] text-on-surface-variant font-medium tracking-wide uppercase">Sprite Studio</p>
        </div>
      </div>

      <nav className="flex flex-col gap-2">
        {menuItems.map((item) => {
          const isActive = currentView === item.id;
          return (
            <button
              key={item.label}
              onClick={() => {
                if (['canvas', 'settings', 'editor'].includes(item.id)) {
                  onNavigate(item.id as any);
                }
              }}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 active:translate-x-1 text-left w-full",
                isActive 
                  ? "bg-gradient-to-br from-primary to-primary-container text-on-primary-container shadow-[2px_2px_10px_rgba(99,102,241,0.3)]" 
                  : "text-on-surface-variant hover:bg-surface hover:text-on-surface"
              )}
            >
              <item.icon className="w-5 h-5" />
              <span className="text-sm font-medium tracking-wide capitalize">{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="mt-auto p-4 bg-surface-container-low rounded-2xl border border-white/5">
        <p className="text-[10px] uppercase tracking-widest text-outline mb-3 font-bold">Storage Usage</p>
        <div className="h-1.5 w-full bg-surface-container-highest rounded-full overflow-hidden mb-2">
          <div className="h-full bg-tertiary w-3/4 rounded-full shadow-[0_0_8px_rgba(255,183,131,0.5)]"></div>
        </div>
        <p className="text-[11px] text-on-surface-variant">750MB / 1GB (Pro Plan)</p>
      </div>
    </aside>
  );
}
