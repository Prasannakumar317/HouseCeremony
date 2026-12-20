import React from 'react';
import { eventDetails } from '../config/eventDetails';
import CeremonyCard from './CeremonyCard';
import { GoldenDivider } from './FloralDecorations';

export default function CeremonyTimeline() {
  return (
    <>
      <section
        id="ceremonies"
        className="silk-ivory-bg relative overflow-hidden px-3.5 py-16 sm:px-8 sm:py-20"
        aria-label="Auspicious Ceremonies — Rituals and Itinerary"
      >
        <div className="mx-auto max-w-5xl">
          <div className="text-center">
            <p className="font-ui text-xs font-semibold uppercase tracking-[0.28em] text-[#006D77]">
              Sacred Rituals &amp; Itinerary
            </p>
            <h2 className="metallic-gold-text-dark font-royal type-section mt-2 font-bold">
              Auspicious Ceremonies
            </h2>
            <p className="font-telugu mt-1.5 text-lg font-bold text-[#801B40] sm:text-xl">
              శుభ కార్యక్రమాలు
            </p>
            {eventDetails.schedule.muhurthamTime && (
              <p className="font-ui mt-2 inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-0.5 rounded-full border border-[#D4AF37]/70 bg-[#FFF8E7]/90 px-4 py-1 text-xs font-semibold text-[#801B40] shadow-sm sm:text-sm">
                <span className="font-playfair">
                  Auspicious Muhurtam: {eventDetails.schedule.muhurthamTime}
                </span>
                <span aria-hidden="true" className="text-[#D4AF37]">•</span>
                <span className="font-telugu font-medium">
                  {eventDetails.schedule.muhurthamTeluguLabel} {eventDetails.schedule.muhurthamTeluguTime}
                </span>
              </p>
            )}
            <GoldenDivider className="my-5" />
          </div>

          {/* Vertical Golden Connecting Timeline */}
          <div className="relative mt-10">
            <div
              aria-hidden="true"
              className="absolute bottom-8 left-[22px] top-8 w-[3px] -translate-x-1/2 rounded-full bg-gradient-to-b from-[#D4AF37]/25 via-[#D4AF37] to-[#D4AF37]/25 md:left-1/2"
            />

            <div className="space-y-8 md:space-y-11">
              {eventDetails.ceremonies.map((ceremony, idx) => (
                <CeremonyCard key={ceremony.key} ceremony={ceremony} index={idx} />
              ))}
            </div>
          </div>
        </div>
      </section>
      <div className="zari-seam" aria-hidden="true" />
    </>
  );
}
