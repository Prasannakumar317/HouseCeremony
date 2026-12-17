import React from 'react';
import { eventConfig } from '../config/eventConfig';
import CeremonyCard from './CeremonyCard';
import { GoldenDivider } from './FloralDecorations';

export default function CeremonyTimeline() {
  return (
    <section
      id="ceremonies"
      className="silk-ivory-bg relative overflow-hidden px-4 py-16 sm:px-8 sm:py-20"
      aria-label="Auspicious Ceremonies — Rituals and Itinerary"
    >
      <div className="mx-auto max-w-5xl">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#006D77]">
            Sacred Rituals &amp; Itinerary
          </p>
          <h2 className="metallic-gold-text-dark font-royal mt-2 text-3xl font-bold sm:text-4xl">
            Auspicious Ceremonies
          </h2>
          <p className="font-telugu mt-1.5 text-lg font-bold text-[#801B40]">
            శుభ కార్యక్రమాలు
          </p>
          <GoldenDivider className="my-5" />
        </div>

        {/* Vertical Golden Connecting Timeline */}
        <div className="relative mt-10">
          <div
            aria-hidden="true"
            className="absolute bottom-8 left-[22px] top-8 w-[3px] -translate-x-1/2 rounded-full bg-gradient-to-b from-[#D4AF37]/25 via-[#D4AF37] to-[#D4AF37]/25 md:left-1/2"
          />

          <div className="space-y-8 md:space-y-11">
            {eventConfig.ceremonies.map((ceremony, idx) => (
              <CeremonyCard key={ceremony.key} ceremony={ceremony} index={idx} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
