/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Flame, Landmark, FileText, Activity } from 'lucide-react';
import BookingForm from '../components/BookingForm';

interface BookingSectionProps {
  selectedProgramTitle: string;
}

export default function BookingSection({ selectedProgramTitle }: BookingSectionProps) {
  return (
    <section id="booking" className="py-24 bg-zinc-950 text-white relative">
      <div className="absolute top-1/2 left-1/4 w-[400px] h-[400px] rounded-full bg-orange-600/5 blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Form left descriptors block */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-zinc-900 border border-zinc-805 rounded-full text-[10px] font-mono tracking-widest text-orange-400 uppercase">
              <Flame className="w-3.5 h-3.5 text-orange-500 fill-orange-500" />
              EXCLUSIVE INDUCTION GATEWAY
            </div>

            <h2 className="text-3xl md:text-5xl font-black tracking-tight text-white leading-tight uppercase">
              RESERVE YOUR VIP RE-BALANCING
            </h2>

            <p className="text-zinc-400 text-sm md:text-base leading-relaxed">
              We provide a single-use complimentary 24-hour pass for premium physical analysis and training rig evaluation. This is specifically formulated for serious, goal-directed prospective members.
            </p>

            {/* Trial Perks block */}
            <div className="space-y-4 pt-6 border-t border-zinc-900">
              <div className="flex gap-3">
                <div className="w-9 h-9 bg-zinc-900 text-orange-400 border border-zinc-850 flex items-center justify-center rounded-xl shrink-0">
                  <Activity className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white uppercase tracking-wide">3D Biometric Segment Scan</h4>
                  <p className="text-xs text-zinc-500 leading-relaxed mt-0.5">Custom scan displaying lean mass split percentages, cellular hydration, and organic skeletal water weight index.</p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="w-9 h-9 bg-zinc-900 text-orange-400 border border-zinc-850 flex items-center justify-center rounded-xl shrink-0">
                  <FileText className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white uppercase tracking-wide">Doctor corrective assessment</h4>
                  <p className="text-xs text-zinc-500 leading-relaxed mt-0.5">Receive a 15-minute customized spinal skeletal mapping layout from our biomechanical lead Dr. Sterling.</p>
                </div>
              </div>
            </div>

            <div className="text-[10px] text-zinc-600 font-mono pt-4 border-t border-zinc-90 w-full flex justify-between">
              <span>* ONLY VALID FOR FIRST TIME ADMISSION</span>
              <span>* REGION APPROVED ONLY</span>
            </div>
          </div>

          {/* Form right actual booking layout */}
          <div className="lg:col-span-7">
            <BookingForm initialProgramTitle={selectedProgramTitle} />
          </div>

        </div>
      </div>
    </section>
  );
}
