import React from 'react';
import { Bell, HelpCircle } from 'lucide-react';

export function TopBar() {
  return (
    <header className="w-full flex justify-between items-center px-6 h-20 bg-surface/60 backdrop-blur-[20px] z-50 border-b border-white/5 shadow-[0_4px_30px_rgba(0,0,0,0.3)]">
      <div className="flex items-center gap-8">
        <span className="text-2xl font-black text-on-surface tracking-tighter">PixelArt Pro</span>
        <nav className="hidden md:flex items-center gap-6 font-bold tracking-tight">
          <a className="text-on-surface-variant hover:text-on-surface transition-all px-3 py-1 rounded-lg" href="#">Projects</a>
          <a className="text-primary border-b-2 border-primary pb-1 px-3" href="#">Configuration</a>
          <a className="text-on-surface-variant hover:text-on-surface transition-all px-3 py-1 rounded-lg" href="#">Cloud Sync</a>
        </nav>
      </div>
      <div className="flex items-center gap-4">
        <button className="p-2 text-on-surface-variant hover:text-on-surface transition-colors relative">
          <Bell className="w-6 h-6" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-tertiary rounded-full shadow-[0_0_8px_#ffb783]"></span>
        </button>
        <button className="p-2 text-on-surface-variant hover:text-on-surface transition-colors">
          <HelpCircle className="w-6 h-6" />
        </button>
        <div className="w-10 h-10 rounded-full overflow-hidden border border-outline-variant/30 active:scale-[0.97] transition-transform cursor-pointer shadow-lg">
          <img 
            alt="User Avatar" 
            className="w-full h-full object-cover" 
            src="https://picsum.photos/seed/nano/100/100" 
            referrerPolicy="no-referrer"
          />
        </div>
      </div>
    </header>
  );
}
