/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { GALLERY_ITEMS } from '../data';
import { Camera, Calendar, ArrowUpRight, Aperture } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState<'All' | 'Facility' | 'Recovery' | 'Lounge' | 'Combat'>('All');

  const categoriesSet: ('All' | 'Facility' | 'Recovery' | 'Lounge' | 'Combat')[] = ['All', 'Facility', 'Recovery', 'Lounge', 'Combat'];

  const filteredItems = GALLERY_ITEMS.filter((item) => {
    if (activeCategory === 'All') return true;
    return item.category === activeCategory;
  });

  return (
    <section id="gallery" className="py-24 bg-zinc-950 text-white relative">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6 pb-6 border-b border-zinc-900">
          <div className="space-y-4 max-w-xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-zinc-900 border border-zinc-805 rounded-full text-[10px] font-mono tracking-widest text-orange-400 uppercase">
              <Camera className="w-3.5 h-3.5" />
              DIGITAL DECK SURVEY
            </div>
            <h2 className="text-3xl md:text-5xl font-black tracking-tight text-white leading-none uppercase">
              PREMIUM ATHLETIC SCENERY
            </h2>
            <p className="text-zinc-500 text-xs md:text-sm leading-relaxed">
              Survey of the physical environment. Explore our matte-black architectural components, high-density custom weight bays, and clinical recovery sections.
            </p>
          </div>

          {/* Gallery categories tabbing */}
          <div className="flex flex-wrap gap-2">
            {categoriesSet.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-lg text-xs font-mono uppercase tracking-widest border transition-all cursor-pointer ${
                  activeCategory === cat
                    ? 'bg-orange-500 border-orange-400 text-white'
                    : 'bg-zinc-900 text-zinc-400 border-zinc-850 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Masonry/Flex Adaptive grid with animation layout */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                key={item.id}
                className="relative aspect-square overflow-hidden rounded-2xl border border-zinc-900 group cursor-crosshair bg-zinc-900"
              >
                {/* Visual Cover Layer Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity z-10" />
                
                {/* Zooming actual photo image */}
                <img
                  src={item.imageUrl}
                  alt={item.caption}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 filter brightness-75 group-hover:brightness-90 grayscale contrast-[1.1] group-hover:grayscale-0"
                  referrerPolicy="no-referrer"
                />

                {/* Corner details hovering labels */}
                <div className="absolute left-6 bottom-6 right-6 z-20 flex justify-between items-end transform translate-y-3 group-hover:translate-y-0 transition-transform duration-300">
                  <div>
                    <span className="text-orange-400 font-mono text-[9px] uppercase tracking-widest block mb-1">
                      {item.category} / ZONE SECURE
                    </span>
                    <span className="text-lg font-bold text-white font-sans tracking-tight">
                      {item.caption}
                    </span>
                  </div>
                  <div className="w-8 h-8 rounded-full bg-orange-500 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-305">
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </div>

                {/* Floating Aperture Indicator on Top-Right */}
                <div className="absolute top-4 right-4 bg-zinc-950/80 backdrop-blur-sm border border-zinc-800 text-[8px] text-zinc-500 font-mono px-2.5 py-1 rounded tracking-widest uppercase z-20">
                  <span className="inline-block w-1.5 h-1.5 bg-orange-500 rounded-full animate-ping mr-1" />
                  HD CAMERA
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Micro facility numbers counter ticker ribbon */}
        <div className="grid grid-cols-2 md:grid-cols-4 mt-12 pt-12 border-t border-zinc-900 gap-8 text-center">
          <div>
            <div className="text-lg font-bold font-mono text-zinc-300">3°C / 37°F</div>
            <div className="text-[9px] text-zinc-500 font-mono uppercase mt-1 tracking-wider">Subzero Bath Plunge</div>
          </div>
          <div>
            <div className="text-lg font-bold font-mono text-zinc-300">12k GAUSS</div>
            <div className="text-[9px] text-zinc-500 font-mono uppercase mt-1 tracking-wider">Metabolic Active Fields</div>
          </div>
          <div>
            <div className="text-lg font-bold font-mono text-zinc-300">100% HEPA</div>
            <div className="text-[9px] text-zinc-500 font-mono uppercase mt-1 tracking-wider">Oxygenation Cabin Filters</div>
          </div>
          <div>
            <div className="text-lg font-bold font-mono text-zinc-300">220 lbs MAX</div>
            <div className="text-[9px] text-zinc-500 font-mono uppercase mt-1 tracking-wider">Dumbbell Power Bay Specs</div>
          </div>
        </div>

      </div>
    </section>
  );
}
