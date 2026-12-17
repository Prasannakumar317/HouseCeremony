import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { eventConfig } from '../config/eventConfig';
import {
  LordGaneshaIllustration,
  MangoLeafToran,
  RoyalGarland,
  CornerFloralFlourish,
  GoldenDivider,
  GoldenMandala,
  PeacockFeather,
  PinkWhiteLotus,
} from './FloralDecorations';

export default function InvitationHero() {
  const scrollToDetails = () => {
    const el = document.getElementById('event-details');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="invitation-hero"
      className="silk-purple-bg relative overflow-hidden px-4 pb-16 pt-6 sm:px-8 sm:pb-24 sm:pt-10"
      aria-label="Royal Main Invitation"
    >
      {/* Slowly Rotating Golden Mandala Backdrop */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        <GoldenMandala className="h-[680px] w-[680px] sm:h-[900px] sm:w-[900px]" opacity={0.14} />
      </div>

      {/* Top Hanging Mango Leaf, Marigold & Rose Toran */}
      <div className="pointer-events-none relative z-10 mx-auto max-w-3xl">
        <MangoLeafToran className="h-14 w-full sm:h-20" />
      </div>

      {/* Mughal-Inspired Ornamental Arch Invitation Frame */}
      <motion.div
        initial={{ opacity: 0, y: 26 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: 'easeOut' }}
        className="relative z-10 mx-auto mt-3 max-w-2xl rounded-b-[32px] rounded-t-[200px] border-2 border-[#D4AF37] bg-gradient-to-b from-[#FFF8E7] via-[#FDF7F0] to-[#F3EAF9] px-5 pb-12 pt-14 text-center shadow-[0_24px_75px_rgba(18,7,35,0.45)] sm:rounded-t-[260px] sm:px-14 sm:pb-16 sm:pt-16"
      >
        {/* Double Gold Inner Arch Border */}
        <div className="pointer-events-none absolute inset-3 rounded-b-[24px] rounded-t-[188px] border border-[#D4AF37]/65 sm:rounded-t-[248px]" />

        {/* Decorative Corner Flourishes */}
        <CornerFloralFlourish position="bottom-left" className="absolute bottom-2 left-2 h-20 w-20 sm:h-24 sm:w-24" />
        <CornerFloralFlourish position="bottom-right" className="absolute bottom-2 right-2 h-20 w-20 sm:h-24 sm:w-24" />

        {/* Hanging Garlands & Peacock Feather Accents */}
        <div className="pointer-events-none absolute -left-5 top-36 hidden sm:block">
          <RoyalGarland side="left" className="h-44 w-11" />
        </div>
        <div className="pointer-events-none absolute -right-5 top-36 hidden sm:block">
          <RoyalGarland side="right" className="h-44 w-11" />
        </div>
        <motion.div
          animate={{ y: [0, -6, 0], rotate: [-4, 3, -4] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute left-5 top-24 hidden opacity-80 sm:block"
        >
          <PeacockFeather className="h-24 w-12 -rotate-12" />
        </motion.div>
        <motion.div
          animate={{ y: [0, -6, 0], rotate: [4, -3, 4] }}
          transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute right-5 top-24 hidden opacity-80 sm:block"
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

          <p className="font-telugu mt-2 text-base font-semibold text-[#801B40] sm:text-lg">
            {eventConfig.event.invocation}
          </p>

          <p className="mt-2.5 text-xs font-semibold uppercase tracking-[0.26em] text-[#512B81] sm:text-sm">
            {eventConfig.event.taglineTop}
          </p>

          {/* Metallic Gold Main Heading */}
          <h1 className="metallic-gold-text-dark font-royal mt-3 text-3xl font-black tracking-[0.12em] sm:text-5xl">
            {eventConfig.event.title}
          </h1>

          <p className="font-telugu mt-2 text-xl font-bold text-[#801B40] sm:text-2xl">
            {eventConfig.event.teluguSubtitle}
          </p>

          <p className="font-script mt-3 text-3xl text-[#C52C72] sm:text-4xl">
            {eventConfig.event.newHomeLine}
          </p>

          {/* Animated Golden Ornamental Divider */}
          <motion.div
            initial={{ scaleX: 0.6, opacity: 0 }}
            whileInView={{ scaleX: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="w-full"
          >
            <GoldenDivider className="my-5" />
          </motion.div>

          {/* Family Names with Staggered Reveal */}
          <div className="space-y-1.5">
            {eventConfig.family.members.map((member, idx) => (
              <motion.p
                key={member}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.25 + idx * 0.12 }}
                className="font-display text-2xl font-bold tracking-wide text-[#512B81] sm:text-3xl"
              >
                {member}
              </motion.p>
            ))}
          </div>

          <GoldenDivider className="my-5" />

          {/* Gold-Bordered Decorative Date Medallion */}
          <div className="relative flex flex-col items-center rounded-full border-2 border-[#D4AF37] bg-gradient-to-r from-[#512B81] via-[#65389C] to-[#512B81] px-7 py-3.5 text-[#FFF8E7] shadow-[0_10px_28px_rgba(81,43,129,0.28)]">
            <span className="font-royal text-sm font-bold tracking-[0.2em] text-[#F8E7A1] sm:text-base">
              {eventConfig.schedule.medallionDate}
            </span>
            <span className="mt-0.5 text-xs font-medium uppercase tracking-[0.24em] text-[#E8DDF5]">
              {eventConfig.schedule.displayDay}
            </span>
          </div>

          {/* English Invitation Message */}
          <p className="font-lora mt-6 max-w-xl text-sm leading-relaxed text-[#2F1B25] sm:text-base sm:leading-loose">
            {eventConfig.invitationMessages.english}
          </p>

          {/* Telugu Invitation Message */}
          <div className="mt-5 max-w-xl rounded-2xl border border-[#D4AF37]/55 bg-[#E8DDF5]/55 px-5 py-4 shadow-inner">
            <p className="font-telugu text-sm leading-relaxed text-[#801B40] sm:text-base sm:leading-loose">
              {eventConfig.invitationMessages.telugu}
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
            animate={{ y: [0, 7, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="mt-5 inline-flex flex-col items-center gap-1 rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#512B81] transition hover:text-[#C52C72] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
          >
            <span>Scroll to Explore</span>
            <ChevronDown className="h-5 w-5 text-[#D4AF37]" />
          </motion.button>
        </div>
      </motion.div>
    </section>
  );
}
