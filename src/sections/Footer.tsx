/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Mail, ArrowRight, Instagram, Twitter, Linkedin, Dumbbell, ShieldAlert, CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubscribed(true);
      setEmail('');
    }, 1000);
  };

  const footerLinks = {
    club: [
      { label: 'Philosophy & Story', id: 'philosophy' },
      { label: 'Elite Curriculums', id: 'programs' },
      { label: 'Client Transitions', id: 'transformations' },
      { label: 'Our Performance Coaches', id: 'coaches' },
    ],
    privileges: [
      { label: 'Memberships Pricing', id: 'pricing' },
      { label: 'Digital Image Deck', id: 'gallery' },
      { label: 'Reserve Induction Guest', id: 'booking' },
    ],
    legal: [
      { label: 'Membership Agreement', url: '#' },
      { label: 'Privacy Regulations', url: '#' },
      { label: 'Valet Terms of Use', url: '#' },
    ]
  };

  return (
    <footer className="bg-zinc-950 text-white border-t border-zinc-900 pt-16 pb-8 relative overflow-hidden">
      {/* Background glowing rings */}
      <div className="absolute bottom-0 right-1/2 translate-x-1/2 w-[350px] h-[150px] rounded-full bg-orange-500/5 blur-[80px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-12 border-b border-zinc-900">
          
          {/* Brand Presentation column */}
          <div className="lg:col-span-4 space-y-6">
            <button
              onClick={() => onNavigate('top')}
              className="flex items-center gap-2 group cursor-pointer text-left"
            >
              <div className="relative flex items-center justify-center w-9 h-9 rounded-lg bg-white text-black font-extrabold shadow-[0_0_15px_rgba(255,255,255,0.15)]">
                <Dumbbell className="w-5 h-5 text-zinc-950 translate-y-[-1px] rotate-[-45deg]" />
              </div>
              <div className="flex flex-col items-start leading-none ml-2">
                <span className="text-lg font-sans font-black tracking-widest text-white group-hover:text-orange-400 transition-colors">
                  AERA
                </span>
                <span className="text-[8px] font-mono tracking-[0.2em] text-zinc-500 uppercase">
                  Performance Club
                </span>
              </div>
            </button>

            <p className="text-zinc-500 text-xs leading-relaxed">
              Uncompromising physical optimization and bio-reconstruction resources custom-designed for elite human performance output.
            </p>

            {/* Social Icons widgets */}
            <div className="flex items-center gap-4 text-zinc-500">
              <span className="hover:text-white transition-colors cursor-pointer">
                <Instagram className="w-4 h-4" />
              </span>
              <span className="hover:text-white transition-colors cursor-pointer">
                <Twitter className="w-4 h-4" />
              </span>
              <span className="hover:text-white transition-colors cursor-pointer">
                <Linkedin className="w-4 h-4" />
              </span>
            </div>
          </div>

          {/* Directory Navigation nodes columns */}
          <div className="lg:col-span-5 grid grid-cols-2 sm:grid-cols-3 gap-8">
            <div>
              <h4 className="text-[10px] text-zinc-400 font-mono tracking-widest uppercase mb-4">
                THE CLUB
              </h4>
              <ul className="space-y-2.5 text-xs">
                {footerLinks.club.map((link) => (
                  <li key={link.id}>
                    <button
                      onClick={() => onNavigate(link.id)}
                      className="text-zinc-500 hover:text-white transition-colors text-left cursor-pointer"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-[10px] text-zinc-400 font-mono tracking-widest uppercase mb-4">
                PRIVILEGES
              </h4>
              <ul className="space-y-2.5 text-xs">
                {footerLinks.privileges.map((link) => (
                  <li key={link.id}>
                    <button
                      onClick={() => onNavigate(link.id)}
                      className="text-zinc-500 hover:text-white transition-colors text-left cursor-pointer"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h4 className="text-[10px] text-zinc-400 font-mono tracking-widest uppercase mb-4">
                GUIDELINES
              </h4>
              <ul className="space-y-2.5 text-xs">
                {footerLinks.legal.map((link, i) => (
                  <li key={i}>
                    <span className="text-zinc-500 hover:text-white transition-colors cursor-pointer">
                      {link.label}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Newsletter transmission input column */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-[10px] text-zinc-400 font-mono tracking-widest uppercase mb-1">
              METABOLIC INTELLIGENCE LETTER
            </h4>
            <p className="text-zinc-500 text-xs leading-relaxed">
              Acquire biweekly newsletters with hormone research parameters, workout rigs updates, and guest slots openings.
            </p>

            <AnimatePresence mode="wait">
              {!subscribed ? (
                <motion.form
                  onSubmit={handleSubscribe}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="relative flex items-center"
                >
                  <input
                    type="email"
                    required
                    placeholder="Enter email contact..."
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-zinc-900 border border-zinc-800 focus:border-orange-500 rounded-xl py-3 pl-4 pr-12 text-xs text-white focus:outline-none transition-all placeholder:text-zinc-700 font-sans"
                  />
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="absolute right-1 w-9 h-9 rounded-lg bg-orange-500 text-white flex items-center justify-center cursor-pointer hover:bg-orange-400 active:scale-90 transition-all"
                    aria-label="Subscribe"
                  >
                    {isSubmitting ? (
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                      <ArrowRight className="w-4 h-4" />
                    )}
                  </button>
                </motion.form>
              ) : (
                <motion.div
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-2 text-xs text-emerald-400 bg-emerald-950/20 border border-emerald-500/15 p-3.5 rounded-xl font-mono"
                >
                  <CheckCircle className="w-4.5 h-4.5" />
                  <span>TRANSMISSION ROUTE BONDED</span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>

        {/* Section bottom regulatory copyright */}
        <div className="pt-8 flex flex-col md:flex-row justify-between items-center text-zinc-650 text-[10px] font-mono gap-4">
          <div className="flex items-center gap-2">
            <ShieldAlert className="w-4.5 h-4.5 text-zinc-600" />
            <span>AERA Performance Club operates strictly under municipal sanitary health regulations.</span>
          </div>
          <div>
            &copy; {new Date().getFullYear()} AERA ATELIER INC. THE APEX OF MODERN HEALTH LONGEVITY & FORCE DEVELOPMENT. ALL RIGHTS RESERVED.
          </div>
        </div>

      </div>
    </footer>
  );
}
