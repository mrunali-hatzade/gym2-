/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PROGRAMS } from '../data';
import ProgramCard from '../components/ProgramCard';
import { Layers, Flame, Compass } from 'lucide-react';

interface ProgramsProps {
  onSelectProgram: (programTitle: string) => void;
}

export default function Programs({ onSelectProgram }: ProgramsProps) {
  const [selectedCategory, setSelectedCategory] = useState('All');

  // Gather unique categories
  const categories = ['All', ...Array.from(new Set(PROGRAMS.map((p) => p.category)))];

  const filteredPrograms = PROGRAMS.filter((p) => {
    if (selectedCategory === 'All') return true;
    return p.category === selectedCategory;
  });

  return (
    <section id="programs" className="py-24 bg-zinc-950 text-white relative">
      <div className="absolute top-1/3 left-10 w-[200px] h-[200px] rounded-full bg-orange-600/5 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6 pb-6 border-b border-zinc-900">
          <div className="space-y-4 max-w-xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-zinc-900 border border-zinc-800 rounded-full text-[10px] font-mono tracking-widest text-orange-400 uppercase">
              <Compass className="w-3.5 h-3.5 text-orange-500 animate-spin-slow" />
              CURRICULUMS & RIGS
            </div>
            <h2 className="text-3xl md:text-5xl font-black tracking-tight text-white leading-none">
              PERFORMANCE PATHS
            </h2>
            <p className="text-zinc-500 text-xs md:text-sm leading-relaxed">
              Unlock mechanical dominance. Every curriculum couples rigorous gym sessions with biomarker synchronization charts.
            </p>
          </div>

          {/* Filtering Tabs */}
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-lg text-xs font-mono uppercase tracking-widest border transition-all cursor-pointer ${
                  selectedCategory === category
                    ? 'bg-orange-500 border-orange-400 text-white shadow-lg shadow-orange-500/20'
                    : 'bg-zinc-900 text-zinc-400 border-zinc-800 hover:text-white'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Programs grid map - Staggered entrance */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredPrograms.map((program) => (
              <motion.div
                layout
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                key={program.id}
              >
                <ProgramCard program={program} onSelect={onSelectProgram} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Micro highlights foot tray */}
        <div className="flex flex-col sm:flex-row items-center justify-between mt-12 p-6 bg-zinc-900/30 border border-zinc-900 rounded-2xl gap-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-orange-500/10 text-orange-400 flex items-center justify-center">
              <Layers className="w-4 h-4" />
            </div>
            <div>
              <span className="text-xs text-zinc-300 font-bold block leading-snug">CUSTOM BIOMETRIC ACCREDITATIONS</span>
              <span className="text-[10px] text-zinc-500 font-mono block">All personal memberships incorporate monthly cardiovascular scan vouchers.</span>
            </div>
          </div>
          <button
            onClick={() => onSelectProgram('Elite Strength & Conditioning')}
            className="text-xs text-orange-400 hover:text-white font-mono uppercase tracking-wider flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            REQUEST FULL GUIDE BOOK
            <span>&rarr;</span>
          </button>
        </div>

      </div>
    </section>
  );
}
