/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { TRANSFORMATIONS } from '../data';
import BeforeAfterSlider from '../components/BeforeAfterSlider';
import { Dumbbell, ArrowLeftRight, TrendingUp } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Transformation() {
  const [activeIndex, setActiveIndex] = useState(0);

  const currentSelection = TRANSFORMATIONS[activeIndex];

  return (
    <section id="transformations" className="py-24 bg-zinc-950 text-white relative">
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[400px] h-[400px] rounded-full bg-orange-600/5 blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-zinc-900 border border-zinc-805 rounded-full text-[10px] font-mono tracking-widest text-orange-400 uppercase">
            <ArrowLeftRight className="w-3.5 h-3.5" />
            EVIDENCE OF PERFORMANCE
          </div>
          <h2 className="text-3xl md:text-5xl font-black tracking-tight text-white leading-none uppercase">
            BIOLOGICAL REALIGNMENT
          </h2>
          <p className="text-zinc-500 text-xs md:text-sm leading-relaxed max-w-lg mx-auto">
            These are not mock models. These are curated physical parameters tracked via metric instrumentation during intensive customized training periods.
          </p>
        </div>

        {/* Client Selection Toggles */}
        <div className="flex justify-center gap-2 mb-10 max-w-md mx-auto">
          {TRANSFORMATIONS.map((item, index) => (
            <button
              key={item.id}
              onClick={() => setActiveIndex(index)}
              className={`flex-1 py-3 text-center rounded-xl border transition-all cursor-pointer ${
                activeIndex === index
                  ? 'bg-orange-500 border-orange-400 text-white font-bold'
                  : 'bg-zinc-900 text-zinc-400 border-zinc-850 hover:bg-zinc-850 hover:text-white'
              }`}
            >
              <div className="text-xs font-mono font-bold">{item.name}</div>
              <div className="text-[9px] font-mono tracking-wide text-zinc-500 mt-0.5 uppercase">
                {item.duration} Journey
              </div>
            </button>
          ))}
        </div>

        {/* Slider Center Display Container */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSelection.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
          >
            <BeforeAfterSlider transformation={currentSelection} />
          </motion.div>
        </AnimatePresence>

        {/* Dynamic Warning footnote layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 mt-16 p-6 border border-zinc-900 rounded-2xl bg-zinc-900/10 text-xs max-w-5xl mx-auto gap-4 items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-orange-500/10 text-orange-400 flex items-center justify-center rounded-full mt-0.5 shrink-0">
              <TrendingUp className="w-5 h-5" />
            </div>
            <div>
              <p className="font-semibold text-zinc-300">Biometric Authenticator Guarantee</p>
              <p className="text-zinc-500 leading-relaxed text-[11px] mt-0.5">
                Every client transformation undergoes dual body-recomposition metric tracking to confirm lean fat mitigation vs muscular water accumulation.
              </p>
            </div>
          </div>
          <div className="text-zinc-500 leading-relaxed text-[11px] md:border-l md:border-zinc-900 md:pl-6">
            Individual speeds and outcomes vary. Biometric factors like metabolic profile depth, deep sleep recovery indexes, and consistent diet commitment are major controllers.
          </div>
        </div>

      </div>
    </section>
  );
}
