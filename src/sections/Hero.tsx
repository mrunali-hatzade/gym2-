/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { ShieldCheck, Flame, ArrowRight, Play, Award, Zap, Crosshair } from 'lucide-react';
import { useEffect, useState } from 'react';

interface HeroProps {
  onCtaclick: () => void;
  onExplorePrograms: () => void;
}

export default function Hero({ onCtaclick, onExplorePrograms }: HeroProps) {
  const [stats, setStats] = useState({ coaches: 0, squareFeet: 0, rating: 0 });

  // Staggered interval to animate numbers on mount
  useEffect(() => {
    const timer = setTimeout(() => {
      setStats({
        coaches: 30,
        squareFeet: 25000,
        rating: 99
      });
    }, 400);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center bg-zinc-950 overflow-hidden pt-20">
      {/* Background Graphic Content with Dark Matte Gradients */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-zinc-950 via-zinc-950/70 to-zinc-950 z-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent z-10" />
        <img
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=1800"
          alt="Cinematic barbell workout training background"
          className="w-full h-full object-cover opacity-35 scale-105 select-none pointer-events-none filter brightness-50"
          referrerPolicy="no-referrer"
        />
      </div>

      {/* Floating neon accent nodes in borders */}
      <div className="absolute top-1/4 left-1/3 w-[350px] h-[350px] rounded-full bg-orange-600/10 blur-[130px] mix-blend-screen pointer-events-none z-0" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-blue-600/10 blur-[150px] mix-blend-screen pointer-events-none z-0" />

      {/* Foreground Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full py-12 md:py-20 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Cinematic copy blocks */}
        <div className="lg:col-span-7 flex flex-col items-start space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 bg-zinc-900 border border-zinc-800 px-3 py-1 rounded-full text-[10px] font-mono tracking-[0.25em] text-orange-400 uppercase"
          >
            <Zap className="w-3 h-3 text-orange-500 fill-orange-500" />
            ELITE PHYSICAL SANCTUARY
          </motion.div>

          {/* Epic headings */}
          <div className="space-y-3">
            <motion.h1
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight text-white leading-[0.95]"
            >
              FORGE YOUR <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-amber-400 to-orange-500 italic drop-shadow-md">
                ULTIMATE
              </span>{' '}
              STRENGTH
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-zinc-400 text-sm md:text-base max-w-lg leading-relaxed pt-1"
            >
              Step into a highly-designed athletic performance center. AERA combines customized biometric profiling, biomechanical recovery pools, and IFBB coaches to maximize your biological index.
            </motion.p>
          </div>

          {/* Action CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
          >
            <button
              onClick={onCtaclick}
              className="px-8 py-4 rounded-xl bg-orange-500 hover:bg-orange-400 text-white text-xs font-mono tracking-widest font-bold uppercase transition-all shadow-lg hover:shadow-orange-500/20 active:scale-95 cursor-pointer flex items-center justify-center gap-2.5"
            >
              RESERVE VIP PASS
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={onExplorePrograms}
              className="px-8 py-4 rounded-xl bg-zinc-905 hover:bg-zinc-900 border border-zinc-800 text-slate-300 text-xs font-mono tracking-widest uppercase transition-all hover:text-white cursor-pointer flex items-center justify-center gap-2"
            >
              EXPLORE Rigs
            </button>
          </motion.div>

          {/* Micro accreditation details */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="flex items-center gap-6 pt-4 border-t border-zinc-900 w-full"
          >
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-orange-500/80" />
              <span className="text-[10px] text-zinc-500 font-mono uppercase tracking-wider">
                Full-Access Certified
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Award className="w-5 h-5 text-zinc-400" />
              <span className="text-[10px] text-zinc-500 font-mono uppercase tracking-wider">
                L2 Sports-Biochem Rigs
              </span>
            </div>
          </motion.div>
        </div>

        {/* Floating statistics panel widgets */}
        <div className="lg:col-span-5 flex flex-col space-y-6 lg:pl-6 relative">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="bg-zinc-950/70 border border-zinc-850 p-6 rounded-2xl backdrop-blur-md relative"
          >
            <div className="absolute top-4 right-4 w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <div className="text-[10px] text-zinc-500 font-mono uppercase tracking-wider mb-2">
              LIVE METRICS INDEX
            </div>
            <div className="space-y-4">
              <div className="flex justify-between items-center text-sm font-sans">
                <span className="text-zinc-400">Recovery Oxygen Flow</span>
                <span className="text-white font-mono font-bold">100% SECURE</span>
              </div>
              <div className="w-full bg-zinc-900 h-1.5 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: '92%' }}
                  transition={{ duration: 1.2, delay: 0.6 }}
                  className="bg-gradient-to-r from-orange-500 to-amber-500 h-full rounded-full"
                />
              </div>
            </div>
          </motion.div>

          {/* Quick Counter Grid */}
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-zinc-950/40 border border-zinc-900 p-4 rounded-xl backdrop-blur-sm text-center">
              <div className="text-2xl font-bold font-sans text-white">4.9★</div>
              <div className="text-[9px] text-zinc-500 font-mono tracking-wider uppercase mt-1">
                Client Rating
              </div>
            </div>
            <div className="bg-zinc-950/40 border border-zinc-900 p-4 rounded-xl backdrop-blur-sm text-center flex flex-col justify-center">
              <div className="text-2xl font-bold font-sans text-white">
                {stats.coaches ? stats.coaches : '...'}
              </div>
              <div className="text-[9px] text-zinc-500 font-mono tracking-wider uppercase mt-1">
                Elite Coaches
              </div>
            </div>
            <div className="bg-zinc-950/40 border border-zinc-900 p-4 rounded-xl backdrop-blur-sm text-center">
              <div className="text-xl font-bold font-sans text-white truncate">
                {stats.squareFeet ? '25k' : '...'} sqft
              </div>
              <div className="text-[9px] text-zinc-500 font-mono tracking-wider uppercase mt-1">
                Onyx Floor
              </div>
            </div>
          </div>

          {/* Dynamic Ambient Quote widget badge */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex items-center gap-4 bg-gradient-to-r from-zinc-900/60 to-transparent border-l-2 border-orange-500 p-4 rounded-r-xl"
          >
            <div className="w-9 h-9 items-center justify-center flex rounded-full bg-zinc-900 text-orange-400">
              <Crosshair className="w-4 h-4" />
            </div>
            <div>
              <p className="text-zinc-400 text-xs italic">
                "Our technology provides you a comprehensive diagnostic output layout so that you stop tracing blind splits."
              </p>
              <span className="text-[8px] text-zinc-600 font-mono block mt-1 uppercase">
                AERA PERFORMANCE TECH DECK
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
