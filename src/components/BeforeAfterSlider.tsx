/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect, MouseEvent, TouchEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Transformation } from '../types';
import { Dumbbell, Percent, Calendar } from 'lucide-react';

interface BeforeAfterSliderProps {
  transformation: Transformation;
}

export default function BeforeAfterSlider({ transformation }: BeforeAfterSliderProps) {
  const [sliderPosition, setSliderPosition] = useState(50); // percentage (0 - 100)
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const position = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(position);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging) return;
    if (e.touches[0]) {
      handleMove(e.touches[0].clientX);
    }
  };

  useEffect(() => {
    const handleMouseUp = () => setIsDragging(false);
    window.addEventListener('mouseup', handleMouseUp);
    window.addEventListener('touchend', handleMouseUp);
    return () => {
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('touchend', handleMouseUp);
    };
  }, []);

  return (
    <div id={`transform-panel-${transformation.id}`} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-zinc-950/40 border border-zinc-800/60 p-6 md:p-8 rounded-3xl backdrop-blur-md">
      {/* Transformation Details */}
      <div className="lg:col-span-5 flex flex-col justify-center space-y-6">
        <div className="inline-flex items-center gap-2 bg-gradient-to-r from-orange-500/10 to-transparent border border-orange-500/20 px-4 py-1.5 rounded-full text-xs text-orange-400 font-mono tracking-widest uppercase">
          <Dumbbell className="w-3.5 h-3.5" />
          {transformation.metric}
        </div>

        <h3 className="text-3xl md:text-4xl font-sans font-bold tracking-tight text-white">
          {transformation.name}
          <span className="text-zinc-500 text-lg font-light ml-2">Age {transformation.age}</span>
        </h3>

        <div className="grid grid-cols-3 gap-4 border-y border-zinc-800/80 py-5 font-mono">
          <div>
            <div className="text-xs text-zinc-500 uppercase tracking-wider mb-1 flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-zinc-400" />
              Duration
            </div>
            <div className="text-lg text-white font-semibold">{transformation.duration}</div>
          </div>
          <div>
            <div className="text-xs text-zinc-500 uppercase tracking-wider mb-1 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-zinc-600 block"></span>
              Before
            </div>
            <div className="text-lg text-zinc-400 font-semibold">{transformation.beforeMetric}</div>
          </div>
          <div>
            <div className="text-xs text-zinc-500 uppercase tracking-wider mb-1 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-orange-500 block"></span>
              After
            </div>
            <div className="text-lg text-orange-400 font-semibold">{transformation.afterMetric}</div>
          </div>
        </div>

        <div className="relative">
          <span className="text-6xl text-orange-500/10 font-serif absolute -top-5 -left-4">“</span>
          <p className="text-zinc-300 text-base italic relative z-10 leading-relaxed font-sans">
            {transformation.quote}
          </p>
        </div>

        <div className="text-xs text-zinc-500 font-mono mt-2">
          COMPLETED PROGRAM: <span className="text-zinc-300 tracking-wider font-semibold">{transformation.programUsed}</span>
        </div>
      </div>

      {/* BEFORE / AFTER SLIDER GRAPHIC */}
      <div className="lg:col-span-7 flex flex-col items-center">
        <div 
          ref={containerRef}
          id={`slider-container-${transformation.id}`}
          className="relative w-full aspect-[4/3] max-w-[580px] rounded-2xl overflow-hidden cursor-ew-resize border border-zinc-800 select-none bg-zinc-900 group"
          onMouseMove={handleMouseMove}
          onTouchMove={handleTouchMove}
          onMouseDown={() => setIsDragging(true)}
          onTouchStart={() => setIsDragging(true)}
        >
          {/* AFTER Image (Full background) */}
          <img 
            src={transformation.afterImage} 
            alt="After Transformation" 
            className="absolute inset-0 w-full h-full object-cover pointer-events-none"
            referrerPolicy="no-referrer"
          />
          <div className="absolute right-4 bottom-4 bg-orange-500/90 text-white font-mono text-xs px-2.5 py-1 rounded border border-orange-400/30 z-20 backdrop-blur-sm tracking-widest font-bold">
            AFTER
          </div>

          {/* BEFORE Image (Clipped layer) */}
          <div 
            className="absolute inset-0 overflow-hidden pointer-events-none z-10"
            style={{ width: `${sliderPosition}%` }}
          >
            <img 
              src={transformation.beforeImage} 
              alt="Before Transformation" 
              className="absolute inset-0 w-full h-full object-cover max-w-[580px]"
              style={{ width: containerRef.current?.getBoundingClientRect().width || 580 }}
              referrerPolicy="no-referrer"
            />
            <div className="absolute left-4 bottom-4 bg-zinc-950/90 text-zinc-400 font-mono text-xs px-2.5 py-1 rounded border border-zinc-800 z-20 backdrop-blur-sm tracking-widest font-bold">
              BEFORE
            </div>
          </div>

          {/* Drag Line Bar Divider */}
          <div 
            className="absolute top-0 bottom-0 w-1 bg-gradient-to-b from-orange-400 via-orange-500 to-amber-400 z-20 pointer-events-none cursor-ew-resize"
            style={{ left: `${sliderPosition}%` }}
          >
            {/* Center Handle Button */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-9 h-9 bg-zinc-950 border border-orange-500 rounded-full flex items-center justify-center shadow-lg shadow-orange-500/20 text-orange-400 transition-all duration-200 group-hover:scale-110 active:scale-95">
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                <path d="M7 16l-4-4 4-4v8zm10-8l4 4-4 4V8z"/>
              </svg>
            </div>
            <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-orange-500/20 text-orange-400 border border-orange-500/30 rounded backdrop-blur px-2 py-0.5 text-[9px] tracking-wide font-mono whitespace-nowrap">
              DRAG SLIDER
            </div>
          </div>
        </div>

        <p className="text-xs text-zinc-500 font-mono mt-3 uppercase tracking-wider">
          💡 Swipe/Drag to reveal full muscular definition changes
        </p>
      </div>
    </div>
  );
}
