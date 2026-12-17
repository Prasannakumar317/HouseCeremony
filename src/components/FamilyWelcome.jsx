import React from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { eventConfig } from '../config/eventConfig';
import {
  BrassDiya,
  GoldenDivider,
  GoldenMandala,
  PeacockIllustration,
  PinkWhiteLotus,
} from './FloralDecorations';

export default function FamilyWelcome() {
  return (
    <section
      id="family-welcome"
      className="silk-closing-bg relative overflow-hidden px-4 py-16 text-center sm:px-8 sm:py-24"
      aria-label="Family Welcome and Gratitude"
    >
      {/* Large Rotating Golden Mandala Backdrop */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        <GoldenMandala className="h-[620px] w-[620px] sm:h-[800px] sm:w-[800px]" opacity={0.16} />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 26 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.75 }}
        className="relative z-10 mx-auto max-w-3xl overflow-hidden rounded-[32px] border-2 border-[#D4AF37] bg-gradient-to-b from-[#661435]/90 via-[#512B81]/90 to-[#3D1858]/95 px-6 py-12 shadow-[0_24px_75px_rgba(0,0,0,0.45)] backdrop-blur-sm sm:px-12 sm:py-14"
      >
        {/* Double Champagne Gold & Rose Gold Inner Border */}
        <div className="pointer-events-none absolute inset-3 rounded-[24px] border border-[#C98E7D]/70" />

        {/* Symmetrical Peacock Artwork */}
        <div className="relative z-10 mb-3 flex items-center justify-center gap-4 sm:gap-8">
          <PeacockIllustration side="left" className="h-16 w-20 sm:h-24 sm:w-28" />
          <div className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-[#D4AF37] bg-[#801B40] shadow-lg">
            <Heart className="h-6 w-6 fill-[#F7D8E4] text-[#F8E7A1]" />
          </div>
          <PeacockIllustration side="right" className="h-16 w-20 sm:h-24 sm:w-28" />
        </div>

        <h2 className="metallic-gold-text font-royal relative z-10 mt-2 text-2xl font-bold leading-snug sm:text-4xl">
          {eventConfig.invitationMessages.closingHeading}
        </h2>
        <p className="font-lora relative z-10 mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#FFF8E7]/95 sm:text-base">
          {eventConfig.invitationMessages.closingSubheading}
        </p>

        <GoldenDivider light className="my-6" />

        <p className="font-script relative z-10 text-4xl text-[#F7D8E4] sm:text-5xl">
          {eventConfig.invitationMessages.closingNote}
        </p>

        <div className="relative z-10 mt-5 space-y-1.5">
          {eventConfig.family.closingMembers.map((member) => (
            <p
              key={member}
              className="font-display text-2xl font-bold tracking-wide text-[#F8E7A1] sm:text-3xl"
            >
              {member}
            </p>
          ))}
        </div>

        <p className="font-script relative z-10 mt-5 text-2xl text-[#C98E7D] sm:text-3xl">
          {eventConfig.family.closingSignature}
        </p>

        <div className="relative z-10 mt-7 flex items-center justify-center gap-6 sm:gap-10">
          <BrassDiya className="h-18 w-11" />
          <PinkWhiteLotus className="h-10 w-16" />
          <BrassDiya className="h-18 w-11" />
        </div>
      </motion.div>
    </section>
  );
}
