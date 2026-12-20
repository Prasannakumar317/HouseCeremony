import React from 'react';
import { eventDetails } from '../config/eventDetails';
import { PinkWhiteLotus } from './FloralDecorations';

export default function Footer() {
  return (
    <footer className="silk-emerald-bg border-t-2 border-[#D4AF37] px-4 py-10 text-center text-[#FFF8E7]">
      <div className="mx-auto flex max-w-3xl flex-col items-center">
        <PinkWhiteLotus className="h-8 w-14" />
        <p className="font-telugu mt-2.5 text-base font-semibold text-[#F8E7A1]">
          {eventDetails.event.invocation}
        </p>
        <p className="metallic-gold-text font-royal mt-1.5 text-lg font-bold tracking-wider sm:text-xl">
          {eventDetails.event.title} • {eventDetails.event.hostedBy}
        </p>
        <p className="font-lora mt-2 text-xs text-[#FFF8E7]/90 sm:text-sm">
          {eventDetails.schedule.displayDateFull}
          {eventDetails.schedule.muhurthamTime
            ? ` • Auspicious Muhurtam: ${eventDetails.schedule.muhurthamTime}`
            : ''}
        </p>
        <p className="font-lora mt-1 max-w-xl text-xs leading-relaxed text-[#E8DDF5]/90 sm:text-sm">
          {eventDetails.venue.singleLineAddress}
        </p>
        <p className="font-display mt-3 text-sm tracking-wide text-[#F8E7A1]/90">
          {eventDetails.family.members.join(' • ')}
        </p>
      </div>
    </footer>
  );
}
