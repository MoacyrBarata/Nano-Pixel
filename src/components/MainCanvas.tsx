import React from 'react';
import { 
  Brush, 
  Eraser, 
  Pipette, 
  PaintBucket, 
  ZoomIn, 
  Grid 
} from 'lucide-react';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

interface MainCanvasProps {
  image: string | null;
  isGenerating: boolean;
}

export function MainCanvas({ image, isGenerating }: MainCanvasProps) {
  return (
    <div className="flex-1 flex gap-6 overflow-hidden">
      {/* Tools Toolbar */}
      <div className="w-16 flex flex-col gap-4 items-center pt-4">
        <div className="flex flex-col gap-2 p-2 bg-surface rounded-2xl border border-white/5 tactile-extrusion">
          <button className="w-10 h-10 flex items-center justify-center rounded-lg bg-surface-highest text-primary">
            <Brush className="w-5 h-5" />
          </button>
          <button className="w-10 h-10 flex items-center justify-center rounded-lg text-on-surface-variant hover:bg-surface-highest transition-colors">
            <Eraser className="w-5 h-5" />
          </button>
          <button className="w-10 h-10 flex items-center justify-center rounded-lg text-on-surface-variant hover:bg-surface-highest transition-colors">
            <Pipette className="w-5 h-5" />
          </button>
          <button className="w-10 h-10 flex items-center justify-center rounded-lg text-on-surface-variant hover:bg-surface-highest transition-colors">
            <PaintBucket className="w-5 h-5" />
          </button>
        </div>
        <div className="flex flex-col gap-2 p-2 bg-surface rounded-2xl border border-white/5 tactile-extrusion">
          <button className="w-10 h-10 flex items-center justify-center rounded-lg text-on-surface-variant hover:bg-surface-highest transition-colors">
            <ZoomIn className="w-5 h-5" />
          </button>
          <button className="w-10 h-10 flex items-center justify-center rounded-lg text-on-surface-variant hover:bg-surface-highest transition-colors">
            <Grid className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Actual Canvas */}
      <div className="flex-1 bg-surface-lowest rounded-3xl relative overflow-hidden tactile-recessed flex items-center justify-center pixel-grid group">
        <div className="w-[400px] h-[400px] relative flex items-center justify-center">
          <AnimatePresence mode="wait">
            {isGenerating ? (
              <motion.div 
                key="loader"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center gap-4 text-primary"
              >
                <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
                <span className="text-xs font-bold uppercase tracking-widest animate-pulse">Computing Pixels...</span>
              </motion.div>
            ) : image ? (
              <motion.img 
                key="image"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                src={image}
                alt="Generated Sprite"
                className="w-full h-full object-contain pixelated silk-shadow rounded-sm"
              />
            ) : (
              <motion.div 
                key="placeholder"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-on-surface-variant flex flex-col items-center gap-4 opacity-30"
              >
                <Brush className="w-20 h-20" />
                <span className="text-sm font-medium">Ready for Nano Banana Input</span>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Floating Canvas Controls */}
          {image && !isGenerating && (
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 px-4 py-2 bg-surface/80 backdrop-blur-md rounded-full border border-white/10 flex items-center gap-4 shadow-xl pointer-events-none transition-opacity duration-300 group-hover:opacity-100 opacity-60">
              <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-tighter">Scale 1200%</span>
              <div className="w-px h-4 bg-outline-variant/30"></div>
              <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-tighter">64 x 64 PX</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
