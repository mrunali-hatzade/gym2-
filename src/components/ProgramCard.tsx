/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef } from 'react';
import { motion } from 'motion/react';
import { Program } from '../types';
import { Check, Flame, ArrowRight, Sparkles } from 'lucide-react';

interface ProgramCardProps {
  program: Program;
  onSelect: (programTitle: string) => void;
}

export default function ProgramCard({ program, onSelect }: ProgramCardProps) {
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [shineStyle, setShineStyle] = useState<React.CSSProperties>({});
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const card = cardRef.current;
    const rect = card.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;

    // Mouse coordinates relative to card
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    // Normalizing coordinates between -0.5 and 0.5
    const rX = -(mouseY / height - 0.5) * 16; // maximum 16 deg tilt
    const rY = (mouseX / width - 0.5) * 16;

    setRotateX(rX);
    setRotateY(rY);

    // Dynamic lens flare gradient style
    setShineStyle({
      background: `radial-gradient(circle 120px at ${mouseX}px ${mouseY}px, rgba(255, 255, 255, 0.12), transparent)`,
      opacity: 1,
    });
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
    setShineStyle({
      opacity: 0,
      transition: 'all 0.5s ease',
    });
  };

  const getIntensityColor = (intensity: string) => {
    switch (intensity) {
      case 'Extreme':
        return 'text-red-400 bg-red-950/30 border-red-500/20';
      case 'High':
        return 'text-orange-400 bg-orange-950/30 border-orange-500/20';
      default:
        return 'text-sky-400 bg-sky-950/30 border-sky-500/20';
    }
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transformStyle: 'preserve-3d',
        perspective: '1000px',
      }}
      className="h-full"
    >
      <motion.div
        animate={{
          rotateX,
          rotateY,
        }}
        transition={{ type: 'spring', stiffness: 200, damping: 25, mass: 0.5 }}
        className="relative h-full flex flex-col bg-zinc-950 border border-zinc-800/80 rounded-2xl overflow-hidden shadow-2xl hover:border-orange-500/30 transition-colors duration-300 group"
      >
        {/* Dynamic Flashlight Shine Effect */}
        <div className="absolute inset-0 pointer-events-none z-30 opacity-0" style={shineStyle} />

        {/* Card Image Cover Section */}
        <div className="relative aspect-[16/10] w-full overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent z-10" />
          <img
            src={program.image}
            alt={program.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            referrerPolicy="no-referrer"
          />

          {/* Quick Stats Overlaid */}
          <div className="absolute left-4 top-4 z-20 flex gap-2">
            <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded text-[10px] font-mono border ${getIntensityColor(program.intensity)}`}>
              <Flame className="w-3 h-3" />
              {program.intensity} INTENSITY
            </span>
          </div>

          <div className="absolute right-4 top-4 z-20 font-mono text-[10px] text-zinc-400 bg-zinc-950/80 backdrop-blur-sm px-2.5 py-1 rounded border border-zinc-800">
            {program.duration}
          </div>
        </div>

        {/* Card Body */}
        <div className="p-6 flex-1 flex flex-col justify-between" style={{ transform: 'translateZ(20px)' }}>
          <div>
            <div className="text-xs text-orange-400 font-mono uppercase tracking-widest mb-1.5 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              {program.category}
            </div>
            <h4 className="text-xl font-bold tracking-tight text-white mb-2 group-hover:text-orange-400 transition-colors duration-300">
              {program.title}
            </h4>
            <p className="text-sm text-zinc-400 line-clamp-3 leading-relaxed mb-4">
              {program.description}
            </p>

            <div className="space-y-2 mb-6">
              {program.highlights.map((highlight, index) => (
                <div key={index} className="flex items-center gap-2 text-xs text-zinc-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-orange-500" />
                  {highlight}
                </div>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-zinc-900 flex flex-col gap-3">
            <div className="text-[10px] text-zinc-500 font-mono">
              INCLUDES: {program.features.length} DIAGNOSTIC REPORTS
            </div>

            <button
              onClick={() => onSelect(program.title)}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-zinc-900 hover:bg-orange-500 border border-zinc-850 hover:border-orange-400 text-xs font-mono text-white transition-all duration-300 group/btn"
            >
              REQUEST RESERVATION
              <ArrowRight className="w-4.5 h-4.5 text-zinc-500 group-hover/btn:translate-x-1 group-hover/btn:text-white transition-all duration-300" />
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
