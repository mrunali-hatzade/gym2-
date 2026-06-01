/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { PLANS } from '../data';
import { Check, Flame, HelpCircle, Trophy, Landmark, Ticket } from 'lucide-react';

interface PricingProps {
  onSelectPlan: (programTitle: string) => void;
}

export default function Pricing({ onSelectPlan }: PricingProps) {
  return (
    <section id="pricing" className="py-24 bg-zinc-950 text-white relative">
      {/* Decorative center spotlights */}
      <div className="absolute top-1/2 left-1/4 w-[400px] h-[400px] rounded-full bg-orange-600/5 blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-20 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-zinc-900 border border-zinc-805 rounded-full text-[10px] font-mono tracking-widest text-orange-400 uppercase">
            <Ticket className="w-3.5 h-3.5" />
            UNCOMPROMISING TIERS
          </div>
          <h2 className="text-3xl md:text-5xl font-black tracking-tight text-white leading-none uppercase">
            MEMBERSHIP INVESTMENT
          </h2>
          <p className="text-zinc-500 text-xs md:text-sm leading-relaxed max-w-lg mx-auto">
            Choose your index level. Every tier grants unlimited diagnostic platform compliance, with premium tiers opening subzero hydrothermal blocks.
          </p>
        </div>

        {/* Pricing Layout Container - Grid flex responsive */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {PLANS.map((plan) => {
            const isApex = plan.highlighted;
            const accentLabel = plan.accentColor;

            return (
              <div
                key={plan.id}
                id={`plan-card-${plan.id}`}
                className={`flex flex-col justify-between rounded-2xl p-6 md:p-8 transition-all duration-350 relative overflow-hidden ${
                  isApex
                    ? 'bg-zinc-900 border-2 border-orange-500 shadow-[0_10px_40px_rgba(249,115,22,0.15)] scale-[1.03] z-10'
                    : 'bg-zinc-950/40 border border-zinc-850 hover:border-zinc-700'
                }`}
              >
                {/* Glow highlights top for Elite / Apex plans */}
                {isApex && (
                  <div className="absolute top-0 right-0 bg-gradient-to-l from-orange-400 to-amber-500 text-zinc-950 font-mono text-[9px] font-black tracking-widest px-4 py-1 rounded-bl-xl uppercase">
                    MOST POPULAR
                  </div>
                )}

                {/* Card Top Information */}
                <div>
                  <div className="text-xs font-mono text-zinc-400 uppercase tracking-widest mb-1.5 flex items-center gap-1.5">
                    {isApex && <Flame className="w-4 h-4 text-orange-500 fill-orange-500" />}
                    {plan.name}
                  </div>
                  <p className="text-[11px] text-zinc-500 leading-relaxed min-h-[36px] mb-4">
                    {plan.tagline}
                  </p>

                  <div className="flex items-baseline gap-1.5 border-b border-zinc-900 pb-5 mb-5 font-sans">
                    <span className="text-4xl md:text-5xl font-black text-white">{plan.price}</span>
                    <span className="text-xs text-zinc-500 font-mono lower-case">/{plan.billingPeriod}</span>
                  </div>

                  {/* Feature lists loop */}
                  <ul className="space-y-3.5 mb-8">
                    {plan.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-xs text-zinc-300">
                        <Check className="w-4 h-4 text-orange-400 shrink-0 mt-0.5" />
                        <span className="leading-snug">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Card Button Trigger actions */}
                <button
                  onClick={() => onSelectPlan(plan.name)}
                  className={`w-full py-3.5 rounded-xl font-mono text-xs tracking-wider uppercase font-bold cursor-pointer transition-all ${
                    isApex
                      ? 'bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-400 hover:to-amber-400 text-white shadow-lg'
                      : 'bg-zinc-900 hover:bg-zinc-850 hover:text-white text-zinc-300 border border-zinc-800'
                  }`}
                >
                  ACQUIRE ACCESS TIER
                </button>
              </div>
            );
          })}
        </div>

        {/* Informational Compare disclaimer highlights */}
        <div className="mt-16 flex flex-col md:flex-row justify-between items-center bg-zinc-90 w-full rounded-2xl p-6 border border-zinc-900 text-xs text-zinc-500 gap-4">
          <div className="flex items-center gap-2">
            <HelpCircle className="w-5 h-5 text-zinc-500" />
            <span>Have questions regarding corporate group reservations or local health care plan reimbursement syncs?</span>
          </div>
          <button
            onClick={() => onSelectPlan('VIP Bioathlete Private')}
            className="text-xs text-orange-400 hover:text-white font-mono tracking-wider transition-colors cursor-pointer"
          >
            CONSULT MEMBERS DECK &rarr;
          </button>
        </div>

      </div>
    </section>
  );
}
