/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Award, ShieldCheck, Flame, Scale, Landmark, ChevronRight } from 'lucide-react';

export default function About() {
  const values = [
    {
      title: 'Precision Diagnostics',
      description: 'We do not believe in standard generic routines. Performance begins with continuous biometric analyses via CGMs and localized blood screening.',
      icon: Scale,
    },
    {
      title: 'Elite Human Capital',
      description: 'Train directly under Olympic-accredited biomechanical specialists and IFBB athletes chosen for tactical coaching compliance.',
      icon: Award,
    },
    {
      title: 'Active Nervous Reset',
      description: 'Our sub-zero plunges and hyperbaric bio-saunas actively regenerate your central nervous system for maximum cognitive output.',
      icon: Flame,
    },
  ];

  return (
    <section id="philosophy" className="py-24 bg-zinc-950 text-white relative">
      {/* Background glowing gradients */}
      <div className="absolute top-1/2 right-1/4 w-[300px] h-[300px] rounded-full bg-blue-500/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Column Line Left (Text Block) */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-zinc-900 border border-zinc-800 rounded-full text-[10px] font-mono tracking-widest text-orange-400 uppercase">
              <Landmark className="w-3.5 h-3.5" />
              OUR FOUNDING DOCTRINE
            </div>

            <h2 className="text-3xl md:text-5xl font-black tracking-tight text-white leading-tight">
              A PHYSICAL SANCTUARY FOR THE <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-amber-300">
                UNCOMPROMISING ATHLETE
              </span>
            </h2>

            <p className="text-zinc-400 text-sm md:text-base leading-relaxed">
              Founded in 2018 as an invite-only performance circle for executive leaders and competitive athletes, AERA has evolved into one of the world's most sophisticated sports-science training houses. 
            </p>

            <p className="text-zinc-500 text-sm leading-relaxed">
              We reject commercial gym templates. We designed our onyx-matte landscape to suppress noise, stimulate raw physical output, and foster elite community integration.
            </p>

            {/* Grid of highlights */}
            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-zinc-900 font-mono">
              <div>
                <div className="text-3xl font-extrabold text-orange-400">99.4%</div>
                <div className="text-[10px] text-zinc-500 uppercase tracking-widest mt-1">
                  Biometric Success
                </div>
              </div>
              <div>
                <div className="text-3xl font-extrabold text-white">24/7</div>
                <div className="text-[10px] text-zinc-500 uppercase tracking-widest mt-1">
                  VIP Club Access
                </div>
              </div>
            </div>
          </div>

          {/* Column Right (Luxury Editorial Collage) */}
          <div className="lg:col-span-6 relative">
            <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden border border-zinc-800">
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent z-10" />
              <img
                src="https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=800"
                alt="Olympic lifting floor at AERA"
                className="w-full h-full object-cover select-none pointer-events-none"
                referrerPolicy="no-referrer"
              />
              <div className="absolute left-6 bottom-6 z-20">
                <span className="text-orange-400 font-mono uppercase text-xs tracking-widest block mb-1">
                  ONYX CORE RIGS
                </span>
                <span className="text-xl font-bold font-sans text-white">
                  Designed for heavy, multi-joint force application.
                </span>
              </div>
            </div>

            {/* Overset offset badge */}
            <div className="absolute -bottom-6 -right-4 bg-zinc-900 border border-zinc-800 p-5 rounded-xl shadow-2xl max-w-[240px] hidden sm:block">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 flex items-center justify-center">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs text-zinc-400 block font-sans">Diagnostics Grade</span>
                  <span className="text-sm font-bold text-white font-mono uppercase tracking-wide">CLINICAL L2</span>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Highlight Values List */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16 pt-16 border-t border-zinc-900">
          {values.map((v, i) => (
            <div
              key={v.title}
              className="bg-zinc-950 border border-zinc-900 hover:border-zinc-800 p-6 rounded-2xl transition-all hover:-translate-y-1 block group"
            >
              <div className="w-11 h-11 bg-zinc-900 text-orange-400 border border-zinc-800 group-hover:bg-orange-500 group-hover:text-white group-hover:border-orange-400 transition-all rounded-xl flex items-center justify-center mb-4">
                <v.icon className="w-5 h-5" />
              </div>
              <h4 className="text-lg font-bold text-white mb-2 leading-tight">
                {v.title}
              </h4>
              <p className="text-xs text-zinc-500 leading-relaxed">
                {v.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
