import React from 'react';
import { 
  Plus, 
  Upload, 
  Bolt, 
  Eye, 
  Lock,
  LockOpen
} from 'lucide-react';
import { cn } from '../lib/utils';
import { Palette } from '../types';

interface RightPanelProps {
  palette: Palette;
  onPaletteChange: (p: Palette) => void;
}

export function RightPanel({ palette, onPaletteChange }: RightPanelProps) {
  return (
    <div className="w-80 flex flex-col gap-6 overflow-y-auto pr-1">
      {/* Reference Image Section */}
      <section className="bg-surface p-5 rounded-3xl border border-white/5 tactile-extrusion">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-[10px] font-bold text-on-surface uppercase tracking-widest">Reference</h3>
          <button className="text-primary text-[10px] font-bold hover:underline">UPLOAD</button>
        </div>
        <div className="aspect-video bg-surface-lowest rounded-2xl overflow-hidden border border-white/5 relative group cursor-pointer tactile-recessed">
          <img 
            alt="Reference context" 
            className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity" 
            src={`https://picsum.photos/seed/pixel-tech/400/225`} 
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <Upload className="text-white/50 group-hover:scale-110 transition-transform w-6 h-6" />
          </div>
        </div>
      </section>

      {/* Smart Palette Section */}
      <section className="bg-surface p-5 rounded-3xl border border-white/5 tactile-extrusion">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-[10px] font-bold text-on-surface uppercase tracking-widest">Smart Palette</h3>
          <Bolt className="text-tertiary w-4 h-4 fill-current" />
        </div>
        <div className="grid grid-cols-2 gap-3">
          {(Object.entries(palette) as [keyof Palette, string][]).map(([key, color]) => (
            <div key={key} className="flex flex-col gap-1">
              <input 
                type="color"
                value={color}
                onChange={(e) => onPaletteChange({ ...palette, [key]: e.target.value })}
                className="h-14 w-full cursor-pointer appearance-none bg-transparent border-none p-0 overflow-hidden rounded-xl"
                style={{
                  '--shadow': '0 0 10px rgba(0,0,0,0.5) inset',
                } as any}
              />
              <div 
                className="h-14 w-full rounded-xl border border-white/10 shadow-inner cursor-pointer hover:scale-[1.02] transition-transform pointer-events-none"
                style={{ backgroundColor: color }}
              />
              <span className="text-[9px] text-outline text-center uppercase tracking-tighter">{key}</span>
            </div>
          ))}
        </div>
        <button 
          className="w-full mt-6 py-3 bg-surface-highest text-on-surface text-[10px] font-bold rounded-xl border border-white/5 tactile-extrusion hover:bg-surface-bright transition-colors"
          onClick={() => {
             // Mock regenerate with random colors matching luminosity
          }}
        >
          REGENERATE HARMONY
        </button>
      </section>

      {/* Layer List Section */}
      <section className="bg-surface p-5 rounded-3xl border border-white/5 tactile-extrusion flex-1">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-[10px] font-bold text-on-surface uppercase tracking-widest">Layers</h3>
          <button className="text-on-surface-variant hover:text-on-surface">
            <Plus className="w-5 h-5" />
          </button>
        </div>
        <div className="space-y-3">
          <div className="flex items-center gap-3 p-3 bg-surface-high rounded-xl border border-white/5">
            <Eye className="w-4 h-4 text-outline fill-current" />
            <span className="text-xs font-bold flex-1 text-on-surface">Sprite_Layer</span>
            <Lock className="w-4 h-4 text-outline" />
          </div>
          <div className="flex items-center gap-3 p-3 bg-surface-lowest/30 rounded-xl opacity-60">
            <Eye className="w-4 h-4 text-outline" />
            <span className="text-xs font-medium flex-1 text-on-surface-variant">FX_Layer</span>
            <LockOpen className="w-4 h-4 text-outline" />
          </div>
          <div className="flex items-center gap-3 p-3 bg-surface-lowest/30 rounded-xl opacity-60">
            <Eye className="w-4 h-4 text-outline" />
            <span className="text-xs font-medium flex-1 text-on-surface-variant">Grid_Helper</span>
            <LockOpen className="w-4 h-4 text-outline" />
          </div>
        </div>
      </section>
    </div>
  );
}
