/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Landmark, ShieldCheck, Trophy, Dumbbell } from 'lucide-react';

interface NavbarProps {
  onNavigate: (sectionId: string) => void;
  activeSection: string;
}

export default function Navbar({ onNavigate, activeSection }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Philosophy', id: 'philosophy' },
    { label: 'Programs', id: 'programs' },
    { label: 'Transformations', id: 'transformations' },
    { label: 'Elite Coaches', id: 'coaches' },
    { label: 'Memberships', id: 'pricing' },
    { label: 'Gallery', id: 'gallery' },
    { label: 'Reserve Trial', id: 'booking' },
  ];

  const handleLinkClick = (id: string) => {
    setIsOpen(false);
    onNavigate(id);
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-zinc-950/80 border-b border-zinc-900/80 shadow-[0_4px_30px_rgba(0,0,0,0.8)] backdrop-blur-md py-4'
            : 'bg-transparent border-b border-white/5 py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Elite Athletic Branding */}
          <button
            onClick={() => handleLinkClick('top')}
            className="flex items-center gap-2 group cursor-pointer"
          >
            <div className="relative flex items-center justify-center w-9 h-9 rounded-lg bg-white text-black font-extrabold shadow-[0_0_15px_rgba(255,255,255,0.2)] transition-shadow group-hover:shadow-[0_0_20px_rgba(249,115,22,0.4)]">
              <Dumbbell className="w-5 h-5 text-zinc-950 translate-y-[-1px] rotate-[-45deg]" />
              <div className="absolute inset-0 rounded-lg border border-orange-500 opacity-0 group-hover:opacity-100 transition-opacity" />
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

          {/* Desktop Sitemap Nodes */}
          <nav className="hidden lg:flex items-center gap-7">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleLinkClick(item.id)}
                  className={`text-xs font-mono tracking-widest uppercase relative py-1 cursor-pointer transition-colors ${
                    isActive ? 'text-orange-400' : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="activeNavIndicator"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-orange-500 to-amber-400"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Action Call for Bookings */}
          <div className="hidden lg:flex items-center gap-4">
            <button
              onClick={() => handleLinkClick('booking')}
              className="px-5 py-2.5 rounded-full bg-white hover:bg-orange-500 border border-zinc-900 text-[10px] font-mono tracking-widest text-zinc-950 hover:text-white font-bold transition-all hover:scale-105 active:scale-95 cursor-pointer shadow-[0_4px_12px_rgba(0,0,0,0.3)]"
            >
              BOOK GUEST PASS
            </button>
          </div>

          {/* Mobile Hamburg Trigger Toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-1 rounded bg-zinc-900 border border-zinc-800 text-zinc-300 hover:text-white focus:outline-none cursor-pointer"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer Slide Navigation */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-x-0 top-[73px] bottom-0 bg-zinc-950/95 backdrop-blur-lg z-40 lg:hidden flex flex-col p-8 justify-between border-t border-zinc-900"
          >
            <div className="space-y-6 pt-4">
              <div className="text-[10px] text-zinc-500 font-mono tracking-[0.3em] uppercase mb-4">
                AUTHENTIC CLUB DIRECTORY
              </div>
              <div className="flex flex-col space-y-4">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => handleLinkClick(item.id)}
                    className="text-left text-2xl font-bold font-sans tracking-tight text-white hover:text-orange-500 transition-colors"
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="border-t border-zinc-900 pt-6 space-y-4">
              <button
                onClick={() => handleLinkClick('booking')}
                className="w-full py-4 rounded-xl bg-orange-500 hover:bg-orange-400 text-white font-mono text-xs tracking-widest font-bold uppercase transition-all flex items-center justify-center gap-2"
              >
                BOOK FREE ACCESS
              </button>
              <div className="flex justify-between text-[9px] text-zinc-600 font-mono">
                <span>GATE PASS REQUIRED</span>
                <span>OPEN 24/7 FOR MEMBERS</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
