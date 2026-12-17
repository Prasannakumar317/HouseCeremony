import React from 'react';
import { eventConfig } from '../config/eventConfig';
import { PinkWhiteLotus } from './FloralDecorations';

export default function Footer() {
  return (
    <footer className="silk-emerald-bg border-t-2 border-[#D4AF37] px-4 py-9 text-center text-[#FFF8E7]">
      <div className="mx-auto flex max-w-3xl flex-col items-center">
        <PinkWhiteLotus className="h-8 w-14" />
        <p className="font-telugu mt-2 text-sm font-semibold text-[#F8E7A1]">
          {eventConfig.event.invocation}
        </p>
        <p className="metallic-gold-text font-royal mt-1 text-lg font-bold tracking-wider">
          {eventConfig.event.title} • {eventConfig.event.hostedBy}
        </p>
        <p className="mt-1 text-xs text-[#FFF8E7]/85">
          {eventConfig.schedule.displayDateFull} • {eventConfig.venue.name}
        </p>
      </div>
    </footer>
  );
}
