/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, Clock, User, Phone, MessageSquare, ChevronDown, CheckCircle, Smartphone, ArrowRight, ShieldCheck } from 'lucide-react';
import { PROGRAMS } from '../data';

interface BookingFormProps {
  initialProgramTitle?: string;
  onSuccess?: () => void;
}

export default function BookingForm({ initialProgramTitle = '', onSuccess }: BookingFormProps) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    program: initialProgramTitle || PROGRAMS[0].title,
    experience: 'Intermediate',
    date: '2026-06-01',
    time: '09:00',
    notes: '',
    sendWhatsApp: true,
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [voucherId, setVoucherId] = useState('');

  const dropdownPrograms = PROGRAMS.map((p) => p.title);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) {
      return;
    }

    setIsSubmitting(true);

    // Simulate luxury API server register
    setTimeout(() => {
      const generatedId = `AERA-${Math.floor(100000 + Math.random() * 900000)}`;
      setVoucherId(generatedId);
      setIsSubmitting(false);
      setIsSuccess(true);
      if (onSuccess) onSuccess();
    }, 1200);
  };

  const triggerWhatsApp = () => {
    // Generate prefilled luxury text
    const message = `Hello AERA Performance Club! I would like to confirm my luxury guest reservation.

📌 RESERVATION CODE: ${voucherId}
👤 NAME: ${formData.name}
🏋️ PROGRAM: ${formData.program}
⚡ LEVEL: ${formData.experience}
📅 DATE: ${formData.date}
⏰ TIME: ${formData.time}

Please confirm my elite membership trial. Thank you!`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/15550199?text=${encodedMessage}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div id="booking-card" className="w-full bg-zinc-950/80 border border-zinc-800/80 p-6 md:p-10 rounded-3xl relative overflow-hidden backdrop-blur-xl">
      {/* Decorative top grid */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-orange-500/5 via-transparent to-transparent pointer-events-none" />

      <AnimatePresence mode="wait">
        {!isSuccess ? (
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-6 relative z-10"
          >
            <div>
              <h3 className="text-2xl md:text-3xl font-sans font-bold tracking-tight text-white mb-2">
                RESERVE EXECUTIVE TRIAL
              </h3>
              <p className="text-zinc-400 text-sm">
                Unlock 24-hours of high-performance floor access, thermal plunges, and physical assessment reports.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Full Name */}
              <div className="space-y-2">
                <label className="block text-xs font-mono text-zinc-400 uppercase tracking-wider">Your Full Name</label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                  <input
                    type="text"
                    required
                    placeholder="Marcus V."
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-zinc-900/60 border border-zinc-800 focus:border-orange-500 rounded-xl py-3 pl-11 pr-4 text-sm text-white focus:outline-none transition-all placeholder:text-zinc-600 font-sans"
                  />
                </div>
              </div>

              {/* Phone/Signal Number */}
              <div className="space-y-2">
                <label className="block text-xs font-mono text-zinc-400 uppercase tracking-wider">Direct Phone Contact</label>
                <div className="relative">
                  <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                  <input
                    type="tel"
                    required
                    placeholder="+1 (555) 0199"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full bg-zinc-900/60 border border-zinc-800 focus:border-orange-500 rounded-xl py-3 pl-11 pr-4 text-sm text-white focus:outline-none transition-all placeholder:text-zinc-600 font-sans"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Program Selector */}
              <div className="space-y-2">
                <label className="block text-xs font-mono text-zinc-400 uppercase tracking-wider">Target Performance Track</label>
                <div className="relative">
                  <select
                    value={formData.program}
                    onChange={(e) => setFormData({ ...formData, program: e.target.value })}
                    className="w-full bg-zinc-900/60 border border-zinc-800 focus:border-orange-500 rounded-xl py-3 px-4 text-sm text-white focus:outline-none transition-all appearance-none font-sans"
                  >
                    {dropdownPrograms.map((title) => (
                      <option key={title} value={title} className="bg-zinc-950 text-white">
                        {title}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400 pointer-events-none" />
                </div>
              </div>

              {/* Experience tier */}
              <div className="space-y-2">
                <label className="block text-xs font-mono text-zinc-400 uppercase tracking-wider">Athletic Background</label>
                <div className="flex gap-2">
                  {['Beginner', 'Intermediate', 'Vetted Athlete'].map((tier) => (
                    <button
                      key={tier}
                      type="button"
                      onClick={() => setFormData({ ...formData, experience: tier })}
                      className={`flex-1 py-3 text-xs font-mono rounded-xl border transition-all ${
                        formData.experience === tier
                          ? 'bg-orange-500/10 border-orange-500 text-orange-400'
                          : 'bg-zinc-900/40 border-zinc-800 text-zinc-400 hover:text-white'
                      }`}
                    >
                      {tier}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Date */}
              <div className="space-y-2">
                <label className="block text-xs font-mono text-zinc-400 uppercase tracking-wider">Session Date</label>
                <div className="relative">
                  <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                  <input
                    type="date"
                    required
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="w-full bg-zinc-900/60 border border-zinc-800 focus:border-orange-500 rounded-xl py-3 pl-11 pr-4 text-sm text-white focus:outline-none transition-all font-sans"
                  />
                </div>
              </div>

              {/* Time */}
              <div className="space-y-2">
                <label className="block text-xs font-mono text-zinc-400 uppercase tracking-wider">Session Time</label>
                <div className="relative">
                  <Clock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                  <input
                    type="time"
                    required
                    value={formData.time}
                    onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                    className="w-full bg-zinc-900/60 border border-zinc-800 focus:border-orange-500 rounded-xl py-3 pl-11 pr-4 text-sm text-white focus:outline-none transition-all font-sans"
                  />
                </div>
              </div>
            </div>

            {/* Special Instructions */}
            <div className="space-y-2">
              <label className="block text-xs font-mono text-zinc-400 uppercase tracking-wider">Athletic Goals or Injury Notes (Optional)</label>
              <textarea
                rows={2}
                placeholder="List major fitness markers or spinal rehabilitation needs..."
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                className="w-full bg-zinc-900/60 border border-zinc-800 focus:border-orange-500 rounded-xl p-4 text-sm text-white focus:outline-none transition-all placeholder:text-zinc-600 font-sans resize-none"
              />
            </div>

            {/* WhatsApp option toggle */}
            <div className="flex items-center gap-3 bg-zinc-900/30 border border-zinc-800/40 p-4 rounded-xl">
              <input
                id="sendWhatsApp"
                type="checkbox"
                checked={formData.sendWhatsApp}
                onChange={(e) => setFormData({ ...formData, sendWhatsApp: e.target.checked })}
                className="w-4 h-4 rounded border-zinc-800 text-orange-500 focus:ring-orange-500 bg-zinc-900"
              />
              <label htmlFor="sendWhatsApp" className="text-xs text-zinc-400 font-sans select-none cursor-pointer">
                Send backup reservation ticket direct to my <span className="text-emerald-400 font-semibold font-mono">WhatsApp</span> for express gate entry.
              </label>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-4 rounded-xl bg-gradient-to-r from-orange-600 to-amber-500 hover:from-orange-500 hover:to-amber-400 text-white font-mono text-xs tracking-widest font-bold uppercase transition-all shadow-lg shadow-orange-600/10 hover:scale-[1.01] flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
            >
              {isSubmitting ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  GENERATE RESERVATION VOUCHER
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </motion.form>
        ) : (
          /* SUCCESS VOUCHER DISPLAY */
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="relative z-10 py-6 text-center space-y-6"
          >
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 mb-2">
              <CheckCircle className="w-8 h-8" />
            </div>

            <div>
              <span className="text-xs font-mono text-emerald-400 uppercase tracking-widest bg-emerald-950/40 px-3 py-1 rounded-full border border-emerald-500/15">
                ACCESS SYSTEM COMPLIANT
              </span>
              <h3 className="text-3xl font-sans font-bold text-white mt-3">VOUCHER ISSUED</h3>
              <p className="text-zinc-400 text-sm max-w-md mx-auto mt-2">
                Your luxury physical assessment and guest floor entry passes have been generated successfully.
              </p>
            </div>

            {/* VOUCHER CARD */}
            <div className="max-w-md mx-auto bg-zinc-900 border border-zinc-800 rounded-2xl relative overflow-hidden text-left shadow-2xl">
              {/* Card top notch */}
              <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-orange-500 via-amber-500 to-sky-500" />

              <div className="p-6 space-y-4">
                <div className="flex justify-between items-start border-b border-zinc-800/80 pb-4">
                  <div>
                    <div className="text-[10px] text-zinc-500 font-mono uppercase tracking-wider">MEMBER CODE</div>
                    <div className="text-lg font-bold text-white font-mono tracking-wider">{voucherId}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-[10px] text-zinc-500 font-mono uppercase tracking-wider">CLUB LOCATION</div>
                    <div className="text-xs text-zinc-300 font-sans font-semibold">AERA SKYLINE BAY, SF</div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-y-4 gap-x-2 text-xs font-sans">
                  <div>
                    <div className="text-[10px] text-zinc-500 font-mono tracking-wider">GUEST ATHLETE</div>
                    <div className="text-zinc-200 mt-0.5 font-semibold">{formData.name}</div>
                  </div>
                  <div>
                    <div className="text-[10px] text-zinc-500 font-mono tracking-wider">SELECTED TRACK</div>
                    <div className="text-orange-400 mt-0.5 font-semibold">{formData.program}</div>
                  </div>
                  <div>
                    <div className="text-[10px] text-zinc-500 font-mono tracking-wider">ARRIVAL DATE</div>
                    <div className="text-zinc-200 mt-0.5 font-semibold">{formData.date}</div>
                  </div>
                  <div>
                    <div className="text-[10px] text-zinc-500 font-mono tracking-wider">REPORT TIME</div>
                    <div className="text-zinc-200 mt-0.5 font-semibold">{formData.time} HRS</div>
                  </div>
                </div>

                {/* Simulated Barcode */}
                <div className="pt-4 border-t border-zinc-800/80 flex flex-col items-center">
                  <div className="bg-white p-2.5 rounded-lg mb-2">
                    {/* Compact elegant vector barcode visual in SVGs */}
                    <svg className="w-48 h-8 text-black" viewBox="0 0 100 20">
                      <rect width="2" height="20" x="5" />
                      <rect width="1" height="20" x="8" />
                      <rect width="3" height="20" x="11" />
                      <rect width="1" height="20" x="15" />
                      <rect width="2" height="20" x="18" />
                      <rect width="1" height="20" x="22" />
                      <rect width="4" height="20" x="24" />
                      <rect width="1" height="20" x="30" />
                      <rect width="2" height="20" x="33" />
                      <rect width="3" height="20" x="37" />
                      <rect width="1" height="20" x="42" />
                      <rect width="2" height="20" x="45" />
                      <rect width="1" height="20" x="49" />
                      <rect width="3" height="20" x="52" />
                      <rect width="1" height="20" x="57" />
                      <rect width="4" height="20" x="60" />
                      <rect width="1" height="20" x="66" />
                      <rect width="2" height="20" x="69" />
                      <rect width="1" height="20" x="73" />
                      <rect width="3" height="20" x="76" />
                      <rect width="2" height="20" x="81" />
                      <rect width="1" height="20" x="85" />
                      <rect width="4" height="20" x="88" />
                      <rect width="2" height="20" x="94" />
                    </svg>
                  </div>
                  <span className="text-[9px] text-zinc-500 font-mono tracking-[0.25em]">SECURE ACCREDITED ACCESS ONLY</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              {formData.sendWhatsApp && (
                <button
                  onClick={triggerWhatsApp}
                  className="flex-1 bg-emerald-600 hover:bg-emerald-500 border border-emerald-500/20 text-white py-3.5 px-4 rounded-xl font-mono text-[11px] font-bold uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer transition-all hover:scale-[1.01]"
                >
                  <MessageSquare className="w-4 h-4" />
                  CONFIRM IN WHATSAPP
                </button>
              )}
              <button
                onClick={() => {
                  setIsSuccess(false);
                  setFormData({
                    name: '',
                    phone: '',
                    program: PROGRAMS[0].title,
                    experience: 'Intermediate',
                    date: '2026-06-01',
                    time: '09:00',
                    notes: '',
                    sendWhatsApp: true,
                  });
                }}
                className="flex-1 bg-zinc-800 hover:bg-zinc-700 text-zinc-200 py-3.5 px-4 rounded-xl font-mono text-[11px] font-bold uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer transition-all"
              >
                REQUEST ANOTHER
              </button>
            </div>

            <div className="flex items-center justify-center gap-2 text-zinc-500 text-xs font-sans">
              <ShieldCheck className="w-4 h-4 text-orange-500" />
              <span>Brings ID at reception desk. Terms of VIP Trial active.</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
