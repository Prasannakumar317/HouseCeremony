import React from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { eventDetails } from '../config/eventDetails';
import {
  LordGaneshaIllustration,
  MangoLeafToran,
  RoyalGarland,
  CornerFloralFlourish,
  GoldenDivider,
  FamilyFloralDivider,
  GoldenMandala,
  PeacockFeather,
  PinkWhiteLotus,
} from './FloralDecorations';

export default function InvitationHero() {
  const prefersReducedMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const mandalaY = useTransform(scrollY, [0, 700], [0, prefersReducedMotion ? 0 : 75]);

  const scrollToDetails = () => {
    const el = document.getElementById('event-details');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <section
        id="invitation-hero"
        className="silk-purple-bg relative overflow-hidden px-3.5 pb-16 pt-12 sm:px-8 sm:pb-24 sm:pt-12"
        aria-label="Royal Main Invitation"
      >
        {/* Slowly Rotating Golden Mandala Backdrop with Gentle Parallax */}
        <motion.div
          style={{ y: mandalaY }}
          className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
        >
          <GoldenMandala className="h-[680px] w-[680px] sm:h-[940px] sm:w-[940px]" opacity={0.14} />
        </motion.div>

        {/* Top Hanging Mango Leaf, Marigold & Jasmine Toran */}
        <div className="pointer-events-none relative z-10 mx-auto max-w-3xl">
          <MangoLeafToran className="h-14 w-full sm:h-20" />
        </div>

        {/* Ornamental Golden Arch Invitation Frame */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
          className="animate-gold-border relative z-10 mx-auto mt-3 max-w-2xl rounded-b-[32px] rounded-t-[170px] border-2 border-[#D4AF37] bg-gradient-to-b from-[#FFF8E7] via-[#FDF6F0] to-[#E8DDF5] px-4 pb-12 pt-14 text-center sm:rounded-t-[260px] sm:px-14 sm:pb-16 sm:pt-16"
        >
          {/* Double Gold Inner Arch Border */}
          <div className="pointer-events-none absolute inset-2.5 rounded-b-[24px] rounded-t-[158px] border border-[#D4AF37]/65 sm:inset-3 sm:rounded-t-[248px]" />

          {/* Traditional Floral Corner Decorations */}
          <CornerFloralFlourish position="bottom-left" className="absolute bottom-2 left-2 h-16 w-16 sm:h-24 sm:w-24" />
          <CornerFloralFlourish position="bottom-right" className="absolute bottom-2 right-2 h-16 w-16 sm:h-24 sm:w-24" />

          {/* Hanging Garlands & Peacock Feather Accents */}
          <div className="pointer-events-none absolute -left-5 top-36 hidden sm:block">
            <RoyalGarland side="left" className="h-44 w-11" />
          </div>
          <div className="pointer-events-none absolute -right-5 top-36 hidden sm:block">
            <RoyalGarland side="right" className="h-44 w-11" />
          </div>
          <motion.div
            animate={prefersReducedMotion ? undefined : { y: [0, -6, 0], rotate: [-4, 3, -4] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute left-5 top-24 hidden opacity-85 sm:block"
          >
            <PeacockFeather className="h-24 w-12 -rotate-12" />
          </motion.div>
          <motion.div
            animate={prefersReducedMotion ? undefined : { y: [0, -6, 0], rotate: [4, -3, 4] }}
            transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute right-5 top-24 hidden opacity-85 sm:block"
          >
            <PeacockFeather className="h-24 w-12 rotate-12 scale-x-[-1]" />
          </motion.div>

          <div className="relative z-10 flex flex-col items-center">
            {/* Lord Ganesha Inside Decorative Gold Frame */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.85, delay: 0.15 }}
            >
              <LordGaneshaIllustration className="h-28 w-28 sm:h-32 sm:w-32" framed />
            </motion.div>

            <p className="font-telugu mt-2.5 text-base font-semibold text-[#801B40] sm:text-lg">
              {eventDetails.event.invocation}
            </p>

            <p className="font-display mt-2.5 text-base font-semibold tracking-wide text-[#512B81] sm:text-lg">
              {eventDetails.event.taglineTop}
            </p>
            <p className="font-ui mt-1 text-xs font-medium uppercase tracking-[0.2em] text-[#801B40]/90 sm:text-sm">
              {eventDetails.event.taglineInvite}
            </p>

            {/* Metallic Gold Main Heading */}
            <h1 className="metallic-gold-text-dark font-royal type-hero mt-3 font-black">
              {eventDetails.event.title}
            </h1>

            <p className="font-telugu mt-2 text-xl font-bold text-[#801B40] sm:text-2xl">
              {eventDetails.event.teluguSubtitle}
            </p>

            {/* Emotional Invitation Phrase */}
            <div className="font-script mt-3 space-y-0.5 text-[1.8rem] leading-tight text-[#C52C72] sm:text-[2.25rem]">
              {eventDetails.event.newHomeLines.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>

            <GoldenDivider className="my-5" />

            {/* Family Names Highlight Panel — Pearl Ivory, Lotus Pink & Deep Wine Maroon */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65 }}
              className="silk-family-panel relative w-full max-w-lg rounded-[26px] border-2 border-[#D4AF37] px-4 py-6 shadow-[0_12px_32px_rgba(128,27,64,0.12)] sm:px-8 sm:py-7"
            >
              <div className="pointer-events-none absolute inset-1.5 rounded-[20px] border border-[#C98E7D]/55" />

              <p className="font-ui relative z-10 mb-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#801B40]">
                {eventDetails.event.hostedBy}
              </p>

              <div className="relative z-10 flex flex-col items-center">
                {eventDetails.family.groups.map((group, idx) => (
                  <React.Fragment key={group.id}>
                    <motion.p
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: idx * 0.1 }}
                      className="font-script type-family px-1 text-[#801B40]"
                    >
                      {group.text}
                    </motion.p>
                    {idx < eventDetails.family.groups.length - 1 && (
                      <FamilyFloralDivider className="my-2.5" />
                    )}
                  </React.Fragment>
                ))}
              </div>
            </motion.div>

            <GoldenDivider className="my-5" />

            {/* Gold-Bordered Decorative Date & Muhurtam Medallion in Playfair Display */}
            <div className="relative flex flex-col items-center rounded-[28px] border-2 border-[#D4AF37] bg-gradient-to-r from-[#512B81] via-[#6B3CA3] to-[#512B81] px-7 py-4 text-[#FFF8E7] shadow-[0_10px_28px_rgba(81,43,129,0.3)] sm:px-9">
              <span className="font-playfair text-sm font-bold tracking-[0.18em] text-[#F8E7A1] sm:text-base">
                {eventDetails.schedule.medallionDate}
              </span>
              <span className="font-ui mt-0.5 text-xs font-medium uppercase tracking-[0.24em] text-[#E8DDF5]">
                {eventDetails.schedule.displayDay}
              </span>
              {eventDetails.schedule.muhurthamTime && (
                <>
                  <div className="my-2 h-[1px] w-32 bg-gradient-to-r from-transparent via-[#F8E7A1]/80 to-transparent" />
                  <span className="font-playfair text-xs font-semibold tracking-[0.1em] text-[#FFF8E7] sm:text-sm">
                    Auspicious Muhurtam: {eventDetails.schedule.muhurthamTime}
                  </span>
                  <span className="font-telugu mt-0.5 text-xs font-medium text-[#F8E7A1] sm:text-sm">
                    {eventDetails.schedule.muhurthamTeluguLabel} • {eventDetails.schedule.muhurthamTeluguTime}
                  </span>
                </>
              )}
            </div>

            {/* English Invitation Message */}
            <p className="font-lora type-body mt-6 max-w-xl text-[#2F1B25]">
              {eventDetails.invitationMessages.english}
            </p>

            {/* Telugu Invitation Message */}
            <div className="mt-5 w-full max-w-xl rounded-2xl border border-[#D4AF37]/60 bg-[#E8DDF5]/58 px-4 py-4 shadow-inner sm:px-6">
              <p className="font-telugu type-telugu font-medium text-[#801B40]">
                {eventDetails.invitationMessages.telugu}
              </p>
            </div>

            {/* Pink & White Lotus Accent */}
            <div className="mt-5">
              <PinkWhiteLotus className="h-9 w-14" />
            </div>

            {/* Scroll-Down Indicator */}
            <motion.button
              type="button"
              onClick={scrollToDetails}
              aria-label="Scroll to event details"
              animate={prefersReducedMotion ? undefined : { y: [0, 7, 0] }}
              transition={{ duration: 2.1, repeat: Infinity, ease: 'easeInOut' }}
              className="font-ui mt-5 inline-flex flex-col items-center gap-1 rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#512B81] transition hover:text-[#C52C72] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
            >
              <span>Scroll to Explore</span>
              <ChevronDown className="h-5 w-5 text-[#D4AF37]" />
            </motion.button>
          </div>
        </motion.div>
      </section>
      <div className="zari-seam" aria-hidden="true" />
    </>
  );
}
