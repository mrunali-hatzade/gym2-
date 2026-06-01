/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { TRAINERS } from '../data';
import { Award, Instagram, Twitter, Linkedin, Sparkles, Trophy } from 'lucide-react';

export default function Trainers() {
  return (
    <section id="coaches" className="py-24 bg-zinc-950 text-white relative">
      <div className="absolute top-1/2 right-10 w-[300px] h-[300px] rounded-full bg-blue-500/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6 pb-6 border-b border-zinc-900">
          <div className="space-y-4 max-w-xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-zinc-900 border border-zinc-805 rounded-full text-[10px] font-mono tracking-widest text-orange-400 uppercase">
              <Trophy className="w-3.5 h-3.5 text-orange-500" />
              ELITE HUMAN INTELLECT
            </div>
            <h2 className="text-3xl md:text-5xl font-black tracking-tight text-white leading-none">
              PERFORMANCE CATALYSTS
            </h2>
            <p className="text-zinc-500 text-xs md:text-sm leading-relaxed">
              We do not employ generic floor monitors. Our performance partners are master physiologists and Olympic competitors dedicated to force mechanics.
            </p>
          </div>
          <div className="text-xs text-zinc-500 font-mono hidden md:block">
            COACH-TO-MEMBER RATIO — 1 : 12 DAILY MAX
          </div>
        </div>

        {/* Trainers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {TRAINERS.map((trainer) => (
            <div
              key={trainer.id}
              id={`coach-${trainer.id}`}
              className="bg-zinc-950/40 border border-zinc-850/80 rounded-2xl overflow-hidden hover:border-orange-500/30 transition-colors duration-300 flex flex-col group h-full"
            >
              {/* Profile Portrait */}
              <div className="relative aspect-[4/5] overflow-hidden bg-zinc-900">
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent z-10" />
                <img
                  src={trainer.image}
                  alt={trainer.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 filter grayscale contrast-125 group-hover:grayscale-0"
                  referrerPolicy="no-referrer"
                />

                {/* Trainer Role overlay */}
                <div className="absolute inset-x-4 bottom-4 z-20">
                  <div className="text-[10px] text-orange-400 font-mono uppercase tracking-widest bg-zinc-950/80 backdrop-blur-sm px-2.5 py-1 rounded border border-zinc-850 inline-block">
                    {trainer.role}
                  </div>
                </div>
              </div>

              {/* Profile metadata info */}
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <h4 className="text-lg font-bold text-white group-hover:text-orange-400 transition-colors leading-tight">
                    {trainer.name}
                  </h4>
                  <p className="text-xs text-zinc-400 leading-relaxed font-sans line-clamp-3">
                    {trainer.bio}
                  </p>

                  {/* Certifications and specialties */}
                  <div className="space-y-2 pt-2 border-t border-zinc-900">
                    <div className="text-[9px] text-zinc-500 font-mono uppercase tracking-wider">
                      Specialization Priorities:
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {trainer.specialties.map((spec) => (
                        <span
                          key={spec}
                          className="bg-zinc-950 text-zinc-300 border border-zinc-900 text-[10px] px-2 py-0.5 rounded"
                        >
                          {spec}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Footer certifications and social widgets */}
                <div className="pt-4 border-t border-zinc-900 flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-xs text-zinc-500">
                    <Award className="w-4 h-4 text-orange-500" />
                    <span className="font-mono text-[10px] uppercase truncate max-w-[120px]">
                      {trainer.certifications[0]}
                    </span>
                  </div>

                  <div className="flex items-center gap-3 text-zinc-500">
                    {trainer.social.instagram && (
                      <a
                        href={`https://instagram.com/${trainer.social.instagram}`}
                        target="_blank"
                        rel="noreferrer"
                        className="hover:text-white transition-colors"
                      >
                        <Instagram className="w-4 h-4" />
                      </a>
                    )}
                    {trainer.social.twitter && (
                      <a
                        href={`https://twitter.com/${trainer.social.twitter}`}
                        target="_blank"
                        rel="noreferrer"
                        className="hover:text-white transition-colors"
                      >
                        <Twitter className="w-4 h-4" />
                      </a>
                    )}
                    {trainer.social.linkedin && (
                      <span className="hover:text-white transition-colors cursor-pointer">
                        <Linkedin className="w-4 h-4" />
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
