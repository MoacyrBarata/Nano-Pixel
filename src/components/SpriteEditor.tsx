import React, { useState } from 'react';
import { 
  Crop, 
  Grid3X3, 
  Sparkle, 
  Ruler, 
  PlusCircle, 
  Eye, 
  EyeOff,
  Undo2,
  Redo2,
  ZoomIn,
  ZoomOut,
  SkipBack,
  SkipForward,
  Play,
  CheckCircle2,
  ChevronRight,
  Database
} from 'lucide-react';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

export function SpriteEditor() {
  const [frames, setFrames] = useState([1, 2, 3, 4, 5, 6]);
  const [activeFrame, setActiveFrame] = useState(1);
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex h-screen overflow-hidden gap-6 p-6 pt-0"
    >
      {/* Left: Tool & Layer Panel */}
      <div className="w-72 flex flex-col gap-6 h-full">
        {/* Tool Palette Card */}
        <section className="bg-surface p-5 rounded-[1.5rem] silk-shadow flex flex-col gap-4 border border-white/5">
          <h3 className="text-[10px] font-bold uppercase tracking-[0.1em] text-on-surface-variant/80">Slicing Tools</h3>
          <div className="grid grid-cols-4 gap-2">
            <button className="aspect-square rounded-xl bg-surface-lowest flex items-center justify-center text-primary hover:bg-surface-highest transition-colors active:scale-95 tactile-recessed">
              <Crop className="w-5 h-5" />
            </button>
            <button className="aspect-square rounded-xl bg-surface-lowest flex items-center justify-center text-on-surface-variant hover:bg-surface-highest transition-colors active:scale-95 tactile-recessed">
              <Grid3X3 className="w-5 h-5" />
            </button>
            <button className="aspect-square rounded-xl bg-surface-lowest flex items-center justify-center text-on-surface-variant hover:bg-surface-highest transition-colors active:scale-95 tactile-recessed">
              <Sparkle className="w-5 h-5" />
            </button>
            <button className="aspect-square rounded-xl bg-surface-lowest flex items-center justify-center text-on-surface-variant hover:bg-surface-highest transition-colors active:scale-95 tactile-recessed">
              <Ruler className="w-5 h-5" />
            </button>
          </div>
        </section>

        {/* Layers Panel */}
        <section className="flex-1 bg-surface-lowest/30 rounded-[1.5rem] p-5 flex flex-col gap-4 overflow-hidden border border-white/5">
          <div className="flex justify-between items-center">
            <h3 className="text-[10px] font-bold uppercase tracking-[0.1em] text-on-surface-variant/80">Active Layers</h3>
            <button className="text-tertiary hover:scale-110 transition-transform">
              <PlusCircle className="w-5 h-5" />
            </button>
          </div>
          <div className="flex-1 overflow-y-auto custom-scrollbar space-y-3 pr-2">
            {[
              { id: 'Base_Armor', visible: true, opacity: 100, active: true },
              { id: 'Glow_FX', visible: true, opacity: 60, active: false },
              { id: 'Shadow_Map', visible: false, opacity: 30, active: false },
            ].map((layer) => (
              <div 
                key={layer.id} 
                className={cn(
                  "flex items-center gap-3 p-3 bg-surface rounded-xl border border-white/5 transition-all duration-200",
                  layer.active ? "silk-shadow border-l-4 border-primary bg-surface-high" : "opacity-60 grayscale-[0.5]"
                )}
              >
                <div className="w-10 h-10 rounded bg-surface-lowest flex items-center justify-center tactile-recessed">
                  <div className="w-6 h-6 bg-primary/20 rounded-sm" />
                </div>
                <div className="flex-1">
                  <p className={cn("text-sm font-bold", layer.active ? "text-on-surface" : "text-on-surface-variant")}>{layer.id}</p>
                  <p className="text-[10px] text-on-surface-variant">{layer.visible ? 'Visible' : 'Hidden'} • {layer.opacity}%</p>
                </div>
                {layer.visible ? (
                  <Eye className="w-4 h-4 text-on-surface-variant" />
                ) : (
                  <EyeOff className="w-4 h-4 text-on-surface-variant/40" />
                )}
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Center: Editor Canvas */}
      <div className="flex-1 flex flex-col gap-6 h-full">
        <div className="flex-1 bg-surface-lowest rounded-[2rem] tactile-recessed relative overflow-hidden flex items-center justify-center pixel-grid group">
          <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'linear-gradient(#908fa0 1px, transparent 1px), linear-gradient(90deg, #908fa0 1px, transparent 1px)', backgroundSize: '32px 32px' }} />
          
          <div className="relative group">
            <img 
              alt="Sprite Sheet" 
              className="w-[500px] h-auto object-contain transition-transform duration-500 group-hover:scale-[1.02] pixelated" 
              src="https://picsum.photos/seed/spritesheet/1000/600" 
              referrerPolicy="no-referrer"
            />
            {/* Slice Box Helper */}
            <div className="absolute top-1/4 left-1/4 w-32 h-32 border-2 border-primary/60 bg-primary/10 rounded-md silk-shadow">
              <div className="absolute -top-2 -left-2 w-4 h-4 bg-primary rounded-full shadow-lg" />
              <div className="absolute -bottom-2 -right-2 w-4 h-4 bg-primary rounded-full shadow-lg" />
              <span className="absolute -top-8 left-0 bg-primary text-on-primary text-[10px] px-2 py-1 rounded-full font-bold">SLICE_01</span>
            </div>
          </div>

          {/* Floating Toolbar */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-surface/80 backdrop-blur-lg px-6 py-3 rounded-full flex items-center gap-6 border border-white/5 shadow-2xl">
            <div className="flex items-center gap-4 border-r border-outline-variant/30 pr-6">
              <button className="text-on-surface-variant hover:text-primary transition-colors"><ZoomIn className="w-5 h-5" /></button>
              <span className="text-xs font-bold text-on-surface">400%</span>
              <button className="text-on-surface-variant hover:text-primary transition-colors"><ZoomOut className="w-5 h-5" /></button>
            </div>
            <div className="flex items-center gap-4">
              <button className="text-on-surface-variant hover:text-primary transition-colors"><Undo2 className="w-5 h-5" /></button>
              <button className="text-on-surface-variant hover:text-primary transition-colors"><Redo2 className="w-5 h-5" /></button>
            </div>
          </div>
        </div>

        {/* Timeline */}
        <div className="h-40 bg-surface p-4 rounded-[1.5rem] flex flex-col gap-3 border border-white/5 overflow-hidden silk-shadow">
          <div className="flex justify-between items-center px-2">
            <span className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant/40">Sequence Timeline</span>
            <div className="flex gap-4">
              <span className="text-[10px] font-bold text-tertiary">12 FPS</span>
              <span className="text-[10px] font-bold text-on-surface-variant">24 Frames</span>
            </div>
          </div>
          <div className="flex gap-3 overflow-x-auto custom-scrollbar pb-2">
            {frames.map((f) => (
              <button 
                key={f}
                onClick={() => setActiveFrame(f)}
                className={cn(
                  "min-w-[80px] h-20 rounded-xl flex items-center justify-center p-1 transition-all",
                  activeFrame === f 
                    ? "bg-surface-high border-2 border-primary/40 shadow-lg scale-[1.02]" 
                    : "bg-surface-lowest border border-white/5 opacity-50 hover:opacity-100"
                )}
              >
                <div className="w-full h-full bg-surface-lowest rounded-lg overflow-hidden flex items-center justify-center">
                  <span className={cn("text-[10px] font-bold", activeFrame === f ? "text-primary" : "text-on-surface-variant/40")}>F{f}</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Right: Preview & Properties */}
      <div className="w-80 flex flex-col gap-6 h-full">
        {/* Preview */}
        <section className="aspect-square bg-surface rounded-[2rem] p-6 flex flex-col gap-4 silk-shadow overflow-hidden relative border border-white/5">
          <div className="flex justify-between items-center z-10">
            <h3 className="text-[10px] font-bold uppercase tracking-[0.1em] text-on-surface-variant/80">Real-time Preview</h3>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-tertiary shadow-[0_0_8px_#ffb783] animate-pulse" />
              <span className="text-[10px] font-bold text-on-surface-variant">Live</span>
            </div>
          </div>
          <div className="flex-1 bg-surface-lowest rounded-2xl flex items-center justify-center relative overflow-hidden tactile-recessed">
            <div className="w-32 h-32 bg-primary/10 rounded-lg flex items-center justify-center">
               <Database className="w-12 h-12 text-primary opacity-20" />
            </div>
          </div>
          <div className="flex justify-center items-center gap-6 py-2">
            <button className="text-on-surface-variant hover:text-on-surface transition-colors cursor-pointer">
              <SkipBack className="w-5 h-5" />
            </button>
            <button 
              onClick={() => setIsPlaying(!isPlaying)}
              className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-primary-container flex items-center justify-center text-on-primary-container shadow-xl active:scale-95 transition-transform"
            >
              {isPlaying ? <span className="material-symbols-outlined select-none" style={{ fontVariationSettings: "'FILL' 1" }}>pause</span> : <Play className="w-5 h-5 fill-current" />}
            </button>
            <button className="text-on-surface-variant hover:text-on-surface transition-colors cursor-pointer">
              <SkipForward className="w-5 h-5" />
            </button>
          </div>
        </section>

        {/* Properties / Export */}
        <section className="flex-1 bg-surface-high rounded-[2rem] p-6 flex flex-col gap-6 overflow-y-auto custom-scrollbar border border-white/5 silk-shadow">
          <h3 className="text-[10px] font-bold uppercase tracking-[0.1em] text-on-surface-variant/80">Export Settings</h3>
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-on-surface-variant ml-1">Format</label>
              <div className="grid grid-cols-2 gap-2">
                <button className="py-2 bg-surface-lowest text-on-surface text-xs font-bold rounded-xl tactile-recessed border border-primary/20">GIF</button>
                <button className="py-2 bg-surface-lowest text-on-surface-variant text-xs font-medium rounded-xl hover:bg-surface-highest transition-colors">Spritesheet</button>
              </div>
            </div>
            
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-on-surface-variant ml-1">Padding (px)</label>
              <input 
                type="range" 
                className="w-full h-1 bg-surface-lowest rounded-full appearance-none cursor-pointer accent-primary" 
              />
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-bold text-on-surface-variant ml-1">Looping</label>
              <div className="flex items-center justify-between p-3 bg-surface-lowest rounded-xl tactile-recessed">
                <span className="text-xs font-medium text-on-surface">Infinite Loop</span>
                <button className="w-10 h-5 bg-primary/20 rounded-full relative p-1 transition-all">
                  <div className="w-3 h-3 bg-primary rounded-full shadow-[0_0_8px_#c0c1ff] ml-auto"></div>
                </button>
              </div>
            </div>
          </div>
          <button className="mt-auto w-full py-4 bg-gradient-to-br from-tertiary to-tertiary-container text-on-tertiary-container font-black rounded-2xl shadow-2xl transition-all duration-300 hover:scale-[1.02] active:scale-95 uppercase tracking-widest text-[10px]">
            Generate Asset
          </button>
        </section>
      </div>
    </motion.div>
  );
}
