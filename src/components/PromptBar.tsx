import React from 'react';
import { 
  Sparkle, 
  Loader2,
  AlertCircle
} from 'lucide-react';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

interface PromptBarProps {
  value: string;
  onChange: (val: string) => void;
  onGenerate: () => void;
  isGenerating: boolean;
  cooldown: number;
  error: string | null;
}

export function PromptBar({ value, onChange, onGenerate, isGenerating, cooldown, error }: PromptBarProps) {
  return (
    <div className="flex flex-col gap-2">
      <div className="bg-surface p-4 rounded-2xl tactile-extrusion border border-white/5 flex gap-4 items-center">
        <div className="flex-1 relative">
          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-tertiary">
            <Sparkle className="w-5 h-5 fill-current" />
          </div>
          <input 
            className="w-full bg-surface-lowest border-none rounded-xl py-4 pl-12 pr-4 text-on-surface focus:ring-2 focus:ring-primary/30 transition-all tactile-recessed placeholder:text-outline/50 font-medium" 
            type="text" 
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="A cyber-knight with glowing visor and chrome plate armor, 16-bit aesthetic"
          />
        </div>
        <button 
          onClick={onGenerate}
          disabled={isGenerating || cooldown > 0}
          className={cn(
            "bg-gradient-to-br from-primary to-primary-container text-on-primary-container font-black px-8 py-4 rounded-xl shadow-lg transition-all active:scale-95 flex items-center gap-2 min-w-[160px] justify-center",
            (isGenerating || cooldown > 0) ? "opacity-50 cursor-not-allowed saturate-0" : "hover:brightness-110 active:scale-95"
          )}
        >
          {isGenerating ? (
            <Loader2 className="w-5 h-5 animate-spin" />
          ) : cooldown > 0 ? (
             <span>COOLDOWN {cooldown}s</span>
          ) : (
            "GENERATE"
          )}
        </button>
      </div>
      
      <AnimatePresence>
        {error && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="bg-red-500/10 border border-red-500/20 p-3 rounded-xl flex items-center gap-2 text-red-500 text-xs font-bold"
          >
            <AlertCircle className="w-4 h-4" />
            {error}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
