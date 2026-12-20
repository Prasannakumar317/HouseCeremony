import React from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { eventDetails } from '../config/eventDetails';
import {
  BrassDiya,
  GoldenDivider,
  FamilyFloralDivider,
  GoldenMandala,
  PeacockIllustration,
  PinkWhiteLotus,
} from './FloralDecorations';

export default function FamilyWelcome() {
  return (
    <>
      <section
        id="family-welcome"
        className="silk-closing-bg relative overflow-hidden px-4 py-16 text-center sm:px-8 sm:py-24"
        aria-label="Closing Blessing and Family Gratitude"
      >
        {/* Large Rotating Golden Mandala Backdrop */}
        <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
          <GoldenMandala className="h-[620px] w-[620px] sm:h-[820px] sm:w-[820px]" opacity={0.16} />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75 }}
          className="animate-gold-border relative z-10 mx-auto max-w-3xl overflow-hidden rounded-b-[34px] rounded-t-[160px] border-2 border-[#D4AF37] bg-gradient-to-b from-[#661435]/92 via-[#512B81]/92 to-[#3A1658]/95 px-5 pb-12 pt-14 backdrop-blur-sm sm:rounded-t-[200px] sm:px-12 sm:pb-14 sm:pt-16"
        >
          {/* Double Champagne Gold & Rose Gold Inner Arch Frame */}
          <div className="pointer-events-none absolute inset-2.5 rounded-b-[26px] rounded-t-[148px] border border-[#C98E7D]/70 sm:inset-3 sm:rounded-t-[188px]" />

          {/* Symmetrical Peacock Artwork */}
          <div className="relative z-10 mb-4 flex items-center justify-center gap-3 sm:gap-8">
            <PeacockIllustration side="left" className="h-14 w-18 sm:h-24 sm:w-28" />
            <div className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#D4AF37] bg-[#801B40] shadow-lg sm:h-14 sm:w-14">
              <Heart className="h-5 w-5 fill-[#F7D8E4] text-[#F8E7A1] sm:h-6 sm:w-6" />
            </div>
            <PeacockIllustration side="right" className="h-14 w-18 sm:h-24 sm:w-28" />
          </div>

          <h2 className="metallic-gold-text font-royal type-section relative z-10 mt-2 font-bold leading-snug">
            {eventDetails.invitationMessages.closingHeading}
          </h2>

          <p className="font-lora type-body relative z-10 mx-auto mt-4 max-w-xl text-[#FFF8E7]/95">
            {eventDetails.invitationMessages.closingSubheading}
          </p>

          <p className="font-lora type-body relative z-10 mx-auto mt-3 max-w-xl text-[#E8DDF5]/95">
            {eventDetails.invitationMessages.closingParagraph}
          </p>

          <GoldenDivider light className="my-6" />

          <p className="font-script relative z-10 text-[2.2rem] leading-tight text-[#F7D8E4] sm:text-5xl">
            {eventDetails.invitationMessages.closingNote}
          </p>

          {/* Grouped Family Names with Golden Floral Dividers */}
          <div className="relative z-10 mt-6 flex flex-col items-center">
            {eventDetails.family.groups.map((group, idx) => (
              <React.Fragment key={group.id}>
                <p className="font-script type-family px-1 text-[#F8E7A1]">
                  {group.text}
                </p>
                {idx < eventDetails.family.groups.length - 1 && (
                  <FamilyFloralDivider light className="my-2.5" />
                )}
              </React.Fragment>
            ))}
          </div>

          <p className="font-display relative z-10 mt-6 text-xl font-bold tracking-wider text-[#F7D8E4] sm:text-2xl">
            {eventDetails.family.closingSignature}
          </p>

          <p className="font-telugu type-telugu relative z-10 mt-4 font-semibold text-[#F8E7A1]">
            {eventDetails.family.teluguThanks}
          </p>

          <div className="relative z-10 mt-7 flex items-center justify-center gap-6 sm:gap-10">
            <BrassDiya className="h-18 w-11" />
            <PinkWhiteLotus className="h-10 w-16" />
            <BrassDiya className="h-18 w-11" />
          </div>
        </motion.div>
      </section>
      <div className="zari-seam" aria-hidden="true" />
    </>
  );
}
