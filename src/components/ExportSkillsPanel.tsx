import React from 'react';
import { 
  Download, 
  Settings2, 
  Image as ImageIcon, 
  FileImage, 
  FileVideo,
  Zap,
  Clock,
  Palette,
  Layers,
  CheckCircle2,
  ChevronRight
} from 'lucide-react';
import { cn } from '../lib/utils';
import { motion } from 'motion/react';

export function ExportSkillsPanel() {
  const skills = [
    { name: 'Sub-pixel Dithering', level: 'Level 04', icon: Clock, color: 'text-tertiary', bgColor: 'bg-tertiary/10' },
    { name: 'GBA Color Match', level: 'Active', icon: Palette, color: 'text-primary', bgColor: 'bg-primary/10' },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-6xl mx-auto space-y-12 pb-20 pt-6"
    >
      <section className="space-y-2">
        <h2 className="text-4xl md:text-5xl font-black text-on-surface tracking-[-0.03em]">Export & Skills</h2>
        <p className="text-on-surface-variant text-lg max-w-2xl leading-relaxed">
          Refine your output parameters and inject AI-driven skill enhancements into your final render workflow.
        </p>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* Export Configuration */}
        <div className="md:col-span-7 bg-surface rounded-[2rem] p-8 silk-shadow flex flex-col gap-8 border border-white/5">
          <div className="flex items-center gap-3">
            <CheckCircle2 className="text-primary w-8 h-8" />
            <h3 className="text-2xl font-bold tracking-tight">Format & Resolution</h3>
          </div>
          
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="flex justify-between items-end">
                <label className="text-[10px] font-bold uppercase tracking-[0.1em] text-on-surface-variant">Resolution Scale</label>
                <span className="text-primary font-bold text-xl">400% (3264 × 3264)</span>
              </div>
              <div className="h-12 bg-surface-lowest rounded-2xl recessed-well flex items-center px-4">
                <div className="relative w-full h-2 bg-surface rounded-full overflow-hidden">
                  <div className="absolute top-0 left-0 h-full w-[75%] bg-gradient-to-r from-primary to-primary-container"></div>
                </div>
              </div>
              <div className="flex justify-between px-2 text-[8px] text-on-surface-variant font-medium uppercase tracking-widest">
                <span>100%</span>
                <span>200%</span>
                <span>400%</span>
                <span>800%</span>
                <span>1600%</span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <button className="bg-surface-highest border border-primary/20 rounded-2xl p-4 flex flex-col items-center gap-2 silk-shadow active:scale-95 transition-all">
                <ImageIcon className="text-primary w-6 h-6" />
                <span className="text-sm font-bold">PNG</span>
              </button>
              <button className="bg-surface-lowest text-on-surface-variant/60 rounded-2xl p-4 flex flex-col items-center gap-2 hover:bg-surface-high transition-all active:scale-95">
                <FileImage className="w-6 h-6" />
                <span className="text-sm font-bold">WEBP</span>
              </button>
              <button className="bg-surface-lowest text-on-surface-variant/60 rounded-2xl p-4 flex flex-col items-center gap-2 hover:bg-surface-high transition-all active:scale-95">
                <FileVideo className="w-6 h-6" />
                <span className="text-sm font-bold">GIF</span>
              </button>
            </div>

            <div className="flex items-center justify-between p-5 bg-surface-lowest rounded-2xl border border-white/5">
              <div className="flex flex-col">
                <span className="text-sm font-bold">High Fidelity Mode</span>
                <span className="text-xs text-on-surface-variant">16-bit per channel output</span>
              </div>
              <button className="w-12 h-6 bg-primary/20 rounded-full relative flex items-center px-1">
                <div className="w-4 h-4 bg-primary rounded-full shadow-[0_0_8px_rgba(192,193,255,0.6)] ml-auto"></div>
              </button>
            </div>
          </div>
        </div>

        {/* Skill Enhancers */}
        <div className="md:col-span-5 flex flex-col gap-6">
          <div className="bg-surface rounded-[2rem] p-8 silk-shadow flex-1 flex flex-col gap-6 border border-white/5">
            <div className="flex items-center gap-3">
              <Zap className="text-tertiary w-8 h-8 fill-current" />
              <h3 className="text-2xl font-bold tracking-tight">Active Skills</h3>
            </div>
            <div className="space-y-3">
              {skills.map((skill) => (
                <div key={skill.name} className="flex items-center gap-4 p-4 bg-surface-lowest rounded-2xl group hover:bg-surface-high transition-colors cursor-pointer border border-transparent hover:border-white/5">
                  <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center", skill.bgColor, skill.color)}>
                    <skill.icon className="w-5 h-5" />
                  </div>
                  <div className="flex-1 flex flex-col">
                    <span className="text-sm font-bold">{skill.name}</span>
                    <span className={cn("text-[9px] uppercase tracking-wider font-bold", skill.color)}>{skill.level}</span>
                  </div>
                  <ChevronRight className="w-4 h-4 text-on-surface-variant opacity-40" />
                </div>
              ))}
              <div className="flex items-center gap-4 p-4 bg-surface-lowest rounded-2xl group border border-dashed border-white/10 hover:border-primary/30 transition-all cursor-pointer">
                <div className="w-10 h-10 rounded-xl bg-surface-bright flex items-center justify-center text-on-surface-variant">
                  <Layers className="w-5 h-5" />
                </div>
                <div className="flex-1 text-on-surface-variant/50">
                  <span className="text-sm font-bold italic">Add new skill...</span>
                </div>
                <PlusIcon className="w-5 h-5 text-on-surface-variant/30" />
              </div>
            </div>
          </div>

          <div className="bg-surface-lowest rounded-3xl p-6 border border-white/5 flex flex-col gap-4">
            <span className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">AI-Prompt Injector</span>
            <p className="text-sm leading-relaxed text-indigo-100/80 italic">
              "Enhance with <span className="text-primary font-bold">sub-pixel precision</span>, apply <span className="text-tertiary font-bold">retro-console palette</span> mapping, and optimize for <span className="text-on-surface font-bold">high-contrast</span> shadows."
            </p>
          </div>
        </div>

        {/* Render Action */}
        <div className="md:col-span-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-surface-high rounded-[2rem] p-6 silk-shadow flex items-center gap-6 border border-white/5 group hover:translate-y-[-4px] transition-transform cursor-pointer">
            <div className="h-24 w-24 rounded-2xl overflow-hidden shadow-2xl bg-surface-lowest">
               <img src="https://picsum.photos/seed/cyber/100/100" className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-all" />
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] font-bold text-primary mb-1 uppercase tracking-tighter">Current Canvas</span>
              <span className="text-xl font-bold tracking-tight">Cyber_Night_02</span>
              <span className="text-[10px] text-on-surface-variant">Last saved: 2m ago</span>
            </div>
          </div>
          <div className="md:col-span-2 bg-gradient-to-br from-primary-container/20 to-transparent rounded-[2rem] p-px">
            <div className="bg-surface rounded-prev-[2rem] rounded-[1.9rem] w-full p-8 flex items-center justify-between border border-white/5">
              <div className="space-y-1">
                <h4 className="text-2xl font-black">Ready to Render?</h4>
                <p className="text-on-surface-variant text-sm">Skills and resolution scale are synced to cloud profile.</p>
              </div>
              <button className="px-10 py-5 bg-gradient-to-br from-primary to-primary-container text-on-primary-container rounded-2xl font-black text-lg silk-shadow hover:scale-[1.02] active:scale-[0.98] transition-all">
                EXPORT ART
              </button>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function PlusIcon({ className }: { className?: string }) {
  return (
    <svg className={className} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/>
    </svg>
  );
}
