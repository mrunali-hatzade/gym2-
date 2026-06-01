/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { TESTIMONIALS } from '../data';
import { MessageSquare, Quote, Star, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1));
  };

  const current = TESTIMONIALS[activeIndex];

  return (
    <section id="testimonials" className="py-24 bg-zinc-950 text-white relative">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 w-[300px] h-[300px] rounded-full bg-orange-600/5 blur-[120px] pointer-events-none animate-pulse" />

      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-zinc-900 border border-zinc-805 rounded-full text-[10px] font-mono tracking-widest text-orange-400 uppercase">
            <MessageSquare className="w-3.5 h-3.5" />
            VETTED CLIENT STATEMENTS
          </div>
          <h2 className="text-3xl md:text-5xl font-black tracking-tight text-white leading-none uppercase">
            TRUSTED BY LEADERS
          </h2>
          <p className="text-zinc-500 text-xs md:text-sm leading-relaxed max-w-lg mx-auto">
            Read comprehensive physical outcomes recorded by entrepreneurs, biological researchers, and extreme athletic competitors.
          </p>
        </div>

        {/* Testimonials Slider Body */}
        <div className="relative max-w-4xl mx-auto bg-zinc-950 border border-zinc-900 rounded-3xl p-8 md:p-12 shadow-2xl overflow-hidden">
          <div className="absolute top-0 right-0 w-24 h-24 bg-orange-500/5 blur-3xl rounded-full" />
          
          <Quote className="absolute -top-4 -left-2 text-zinc-900 w-32 h-32 select-none pointer-events-none z-0" />

          <div className="relative z-10 flex flex-col items-center text-center space-y-6">
            
            {/* Stars rating */}
            <div className="flex gap-1 justify-center text-orange-400">
              {Array.from({ length: current.rating }).map((_, idx) => (
                <Star key={idx} className="w-5 h-5 fill-orange-500" />
              ))}
            </div>

            {/* Testimonial Quote Text with Animation */}
            <AnimatePresence mode="wait">
              <motion.p
                key={current.id}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.3 }}
                className="text-lg md:text-2xl text-zinc-200 font-sans italic leading-relaxed max-w-3xl"
              >
                “{current.feedback}”
              </motion.p>
            </AnimatePresence>

            {/* User Profile */}
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center"
              >
                <img
                  src={current.avatarImage}
                  alt={current.clientName}
                  className="w-14 h-14 rounded-full object-cover border-2 border-orange-500/30"
                  referrerPolicy="no-referrer"
                />
                <h4 className="text-base font-bold text-white mt-3 font-sans">
                  {current.clientName}
                </h4>
                <p className="text-[10px] text-zinc-500 font-mono uppercase tracking-wider mt-1">
                  {current.role}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* Slider triggers */}
            <div className="flex items-center gap-6 pt-4">
              <button
                onClick={handlePrev}
                className="w-11 h-11 rounded-full bg-zinc-900 border border-zinc-800 hover:border-orange-550 text-zinc-400 hover:text-white flex items-center justify-center cursor-pointer transition-colors"
                aria-label="Previous Testimonial"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <div className="text-[11px] text-zinc-500 font-mono tracking-widest">
                {activeIndex + 1} / {TESTIMONIALS.length}
              </div>
              <button
                onClick={handleNext}
                className="w-11 h-11 rounded-full bg-zinc-900 border border-zinc-800 hover:border-orange-550 text-zinc-400 hover:text-white flex items-center justify-center cursor-pointer transition-colors"
                aria-label="Next Testimonial"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
