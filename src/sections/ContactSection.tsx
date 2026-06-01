/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Map, Navigation, Clipboard, Compass } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function ContactSection() {
  const [copied, setCopied] = useState(false);

  const address = '555 Marina Boulevard, San Francisco, CA 94123';

  const copyAddress = () => {
    navigator.clipboard.writeText(address);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contacts" className="py-24 bg-zinc-950 text-white relative">
      <div className="absolute bottom-12 right-12 w-[300px] h-[300px] rounded-full bg-blue-500/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6 pb-6 border-b border-zinc-900">
          <div className="space-y-4 max-w-xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-zinc-900 border border-zinc-805 rounded-full text-[10px] font-mono tracking-widest text-orange-400 uppercase">
              <Compass className="w-3.5 h-3.5 text-orange-500" />
              LOCATION ACCREDITATIONS
            </div>
            <h2 className="text-3xl md:text-5xl font-black tracking-tight text-white leading-none uppercase">
              CLUBS DIRECTORY
            </h2>
            <p className="text-zinc-500 text-xs md:text-sm leading-relaxed">
              Find our physical locations across major metropolitan centers or coordinate custom travel plans directly with our executive reception desks.
            </p>
          </div>
          <div className="text-xs text-orange-400 font-mono flex items-center gap-1.5 border border-orange-500/10 px-4 py-1.5 rounded-full bg-orange-500/5 uppercase tracking-wider">
            <span className="w-1.5 h-1.5 bg-orange-500 rounded-full animate-ping" />
            Live Gate Status — OPEN
          </div>
        </div>

        {/* Details Grid layouts - details on left, simulated map on right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Details column (left) */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
            <div className="space-y-6">
              <h3 className="text-2xl font-bold font-sans tracking-tight text-white uppercase">
                AERA SKYLINE BAY
              </h3>
              <p className="text-zinc-400 text-sm leading-relaxed">
                Positioned directly on San Francisco bay with majestic views of the Golden Gate, our physical facility includes custom watercraft docking and secure subterranean executive parking.
              </p>

              {/* Attributes items List */}
              <div className="space-y-4">
                <div className="flex gap-3">
                  <MapPin className="w-5 h-5 text-orange-500 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-[10px] text-zinc-500 font-mono uppercase block tracking-wider">Physical Coordinates</span>
                    <span className="text-sm text-zinc-200 block font-semibold">{address}</span>
                    <button
                      onClick={copyAddress}
                      className="text-[10px] text-orange-400 font-mono hover:text-white uppercase mt-1 inline-flex items-center gap-1.5 transition-colors"
                    >
                      <Clipboard className="w-3 h-3" />
                      {copied ? 'COPIED TO BRIEFCASE' : 'COPY DIRECT ADDRESS'}
                    </button>
                  </div>
                </div>

                <div className="flex gap-3">
                  <Clock className="w-5 h-5 text-zinc-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-[10px] text-zinc-500 font-mono uppercase block tracking-wider">Operating Access Hours</span>
                    <span className="text-sm text-zinc-200 block font-semibold">WEEKDAYS: 24 HOURS CONTINUOUS</span>
                    <span className="text-sm text-zinc-400 block font-sans">WEEKENDS: 06:00 AM - 10:00 PM</span>
                  </div>
                </div>

                <div className="flex gap-3">
                  <Phone className="w-5 h-5 text-zinc-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-[10px] text-zinc-500 font-mono uppercase block tracking-wider">Direct Hotline Communication</span>
                    <span className="text-sm text-zinc-200 block font-semibold hover:text-orange-400 transition-colors">
                      +1 (555) 0199 (Ext: Executive Desk)
                    </span>
                  </div>
                </div>

                <div className="flex gap-3">
                  <Mail className="w-5 h-5 text-zinc-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-[10px] text-zinc-500 font-mono uppercase block tracking-wider">Digital Transmissions</span>
                    <span className="text-sm text-zinc-200 block font-semibold hover:text-orange-400 transition-colors">
                      reception@aeraplay.com
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick access transport note */}
            <div className="p-4 rounded-xl bg-zinc-90 w-full border border-zinc-900 font-sans text-xs text-zinc-500 leading-relaxed">
              💡 <span className="font-semibold text-zinc-350 uppercase font-mono text-[10px] tracking-wider block mb-0.5">VALET & BOAT DOCK SESSIONS</span>
              Private heli-transport and watercraft dock arrivals must be scheduled 2 hours prior with the Concierge deck.
            </div>
          </div>

          {/* Map layout column (right) */}
          <div className="lg:col-span-7 flex flex-col items-center">
            <div className="relative w-full aspect-[4/3] rounded-3xl border border-zinc-800 bg-zinc-900/40 overflow-hidden shadow-2xl flex items-center justify-center group select-none">
              
              {/* Grid map vector lines aesthetic overlay */}
              <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:30px_30px] z-0" />
              
              {/* Radial gradient shading */}
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-zinc-950/20 via-zinc-950/60 to-zinc-950 z-10" />

              {/* Dynamic decorative simulated land masses */}
              <svg className="absolute inset-0 w-full h-full text-zinc-950/60 pointer-events-none z-0 opacity-40 filter blur-[1px]" viewBox="0 0 100 100" preserveAspectRatio="none">
                <path d="M 10 20 Q 30 15 45 40 T 80 30 T 95 80 L 100 100 L 0 100 Z" fill="currentColor" />
                <path d="M 0 0 C 30 20 50 10 100 20 L 100 0 Z" fill="currentColor" />
                {/* Coastal marine pathing */}
                <path d="M 20 40 Q 50 55 60 75" fill="none" stroke="rgba(249,115,22,0.05)" strokeWidth="4" />
              </svg>

              {/* Neon Location Pin point */}
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 flex flex-col items-center">
                {/* Micro outer expanding radial flare */}
                <div className="absolute w-24 h-24 rounded-full border border-orange-500/20 bg-orange-500/5 animate-ping opacity-60" />
                <div className="absolute w-12 h-12 rounded-full border border-orange-500/40 bg-orange-500/10 animate-ping [animation-delay:0.5s] opacity-70" />

                {/* Pin shape */}
                <div className="relative w-8 h-8 rounded-full bg-zinc-950 border-2 border-orange-500 shadow-xl flex items-center justify-center transition-all group-hover:scale-110">
                  <Navigation className="w-4 h-4 text-orange-400 rotate-45 transform" />
                </div>

                {/* Tooltip info */}
                <div className="mt-3 bg-zinc-950 border border-orange-550/30 px-3 py-1.5 rounded-lg backdrop-blur-md shadow-2xl relative text-center whitespace-nowrap">
                  <div className="text-white font-bold text-xs font-sans tracking-tight">AERA SKYLINE BAY</div>
                  <div className="text-[8px] text-orange-400 font-mono mt-0.5 tracking-wider font-bold">LAT: 37.8044° N | LON: 122.4334° W</div>
                </div>
              </div>

              {/* Floating Maps buttons */}
              <div className="absolute bottom-6 right-6 z-20 flex gap-2">
                <a
                  href={`https://maps.google.com/?q=${encodeURIComponent(address)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="bg-zinc-950 border border-zinc-800 text-zinc-300 hover:text-white hover:border-orange-500 px-4 py-2 rounded-xl text-[10px] font-mono uppercase flex items-center gap-1.5 transition-all text-xs shadow-lg cursor-pointer"
                >
                  <Map className="w-3.5 h-3.5" />
                  OPEN GOOGLE MAPS
                </a>
              </div>

              <div className="absolute top-6 left-6 z-20 font-mono text-[9px] text-zinc-500 bg-zinc-950/80 backdrop-blur-sm px-2.5 py-1 rounded border border-zinc-850">
                ACTIVE RADAR OVERLAY — SF BAY REGION
              </div>
            </div>
            
            <p className="text-xs text-zinc-500 font-mono mt-3 uppercase tracking-wider">
              ⚓ SECURE CAR VALET DECK LOCATED AT MARINA BLVD MAIN ROADWAYS
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}
