import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Scissors, Sparkles, FastForward } from 'lucide-react';
import { eventDetails } from '../config/eventDetails';
import {
  LordGaneshaIllustration,
  MangoLeafToran,
  RoyalGarland,
  BrassDiya,
  MulticolourRangoli,
  PeacockIllustration,
  TempleBell,
  GoldenMandala,
  GoldenScissors,
  AmbientPetalsAndParticles,
} from './FloralDecorations';

export default function RibbonOpening({ onComplete, onStartMusic }) {
  const [phase, setPhase] = useState('idle'); // 'idle' | 'approach' | 'snip' | 'opening' | 'done'
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    // Prevent background scroll while the grand entrance dialog is active
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  const handleCutRibbon = () => {
    if (phase !== 'idle') return;
    onStartMusic?.();

    if (prefersReducedMotion) {
      setPhase('done');
      onComplete?.();
      return;
    }

    setPhase('approach');
    setTimeout(() => setPhase('snip'), 520);
    setTimeout(() => setPhase('opening'), 1080);
    setTimeout(() => {
      setPhase('done');
      onComplete?.();
    }, 2850);
  };

  const handleSkip = () => {
    setPhase('done');
    onComplete?.();
  };

  const isCutting = phase === 'approach' || phase === 'snip';
  const isCut = phase === 'snip' || phase === 'opening' || phase === 'done';
  const isDoorsOpen = phase === 'opening' || phase === 'done';

  return (
    <AnimatePresence>
      {phase !== 'done' && (
        <motion.div
          key="royal-palace-opening"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.95, ease: 'easeInOut' }}
          className="silk-emerald-bg fixed inset-0 z-50 flex flex-col items-center justify-between overflow-hidden select-none"
          role="dialog"
          aria-modal="true"
          aria-label="Royal Palace Entrance — Virtual Ribbon Cutting"
        >
          {/* Ambient Slowly Rotating Golden Mandala Backdrop */}
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden">
            <GoldenMandala className="h-[520px] w-[520px] sm:h-[760px] sm:w-[760px]" opacity={0.14} />
          </div>

          {/* Warm Golden Light Radiating From Inside When Wooden Doors Open */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: isDoorsOpen ? 1 : 0 }}
            transition={{ duration: 1.25, ease: 'easeOut' }}
            className="pointer-events-none absolute inset-0 z-10"
            style={{
              background:
                'radial-gradient(circle at center, rgba(255,248,231,0.92) 0%, rgba(248,231,161,0.58) 32%, rgba(232,140,36,0.28) 65%, transparent 100%)',
            }}
          />

          {/* Rich Maroon Velvet Curtains on Left & Right Edges */}
          <motion.div
            animate={{ x: isDoorsOpen ? '-65%' : '0%' }}
            transition={{ duration: 1.45, ease: [0.22, 1, 0.36, 1] }}
            className="velvet-curtain pointer-events-none fixed inset-y-0 left-0 z-20 w-4 border-r-2 border-[#D4AF37]/80 sm:w-14 md:w-20 lg:w-28"
          />
          <motion.div
            animate={{ x: isDoorsOpen ? '65%' : '0%' }}
            transition={{ duration: 1.45, ease: [0.22, 1, 0.36, 1] }}
            className="velvet-curtain pointer-events-none fixed inset-y-0 right-0 z-20 w-4 border-l-2 border-[#D4AF37]/80 sm:w-14 md:w-20 lg:w-28"
          />

          {/* Floating Golden Particles + Colourful Flower Petal Shower on Enter */}
          <AmbientPetalsAndParticles burst={isDoorsOpen} count={isDoorsOpen ? 46 : 12} />

          {/* Top Controls & Hanging Temple Bells */}
          <div className="relative z-40 flex w-full items-start justify-between px-5 pt-2.5 sm:px-10 sm:pt-4">
            <div className="flex items-start gap-2 sm:gap-4">
              <TempleBell className="h-12 w-7 sm:h-20 sm:w-10" />
              <TempleBell className="hidden h-16 w-8 sm:block" delayed />
            </div>

            <div className="flex items-center gap-3">
              <TempleBell className="hidden h-16 w-8 sm:block" delayed />
              <button
                type="button"
                onClick={handleSkip}
                className="font-ui inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/80 bg-[#064E3B]/88 px-3.5 py-1.5 text-xs font-medium text-[#FFF8E7] shadow-md backdrop-blur-sm transition hover:border-[#F8E7A1] hover:bg-[#801B40] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F8E7A1]"
              >
                <span>Skip</span>
                <FastForward className="h-3.5 w-3.5 text-[#F8E7A1]" />
              </button>
            </div>
          </div>

          {/* Main Palace Entrance Assembly */}
          <div className="relative z-30 flex w-full max-w-3xl flex-1 flex-col items-center justify-center px-6 pb-2 sm:px-10">
            {/* Top Invocation, Symmetrical Peacocks & Lord Ganesha */}
            <motion.div
              animate={{ opacity: isDoorsOpen ? 0.2 : 1, y: isDoorsOpen ? -14 : 0 }}
              transition={{ duration: 0.7 }}
              className="mb-2 flex flex-col items-center text-center"
            >
              <div className="flex items-center justify-center gap-1.5 sm:gap-5">
                <PeacockIllustration side="left" className="h-11 w-14 sm:h-16 sm:w-20" />
                <LordGaneshaIllustration className="h-14 w-14 sm:h-20 sm:w-20" framed />
                <PeacockIllustration side="right" className="h-11 w-14 sm:h-16 sm:w-20" />
              </div>

              <p className="font-telugu mt-1 text-sm font-semibold tracking-wide text-[#F8E7A1] drop-shadow sm:text-base">
                {eventDetails.event.invocation}
              </p>
              <p className="font-script mt-0.5 text-2xl leading-tight text-[#F7D8E4] sm:text-3xl">
                {eventDetails.event.welcomeLine}
              </p>
            </motion.div>

            {/* Ornamental Golden Entrance Arch & Carved Wooden Double Doors */}
            <div
              className="relative flex w-full max-w-[440px] flex-1 max-h-[470px] min-h-[300px] items-stretch justify-center rounded-t-[150px] border-[5px] border-[#D4AF37] bg-[#2D140A] p-2 shadow-[0_24px_70px_rgba(0,0,0,0.58),0_0_42px_rgba(212,175,55,0.28)] sm:min-h-[350px]"
              style={{ perspective: '1500px' }}
            >
              {/* Double Metallic Arch Highlight */}
              <div className="pointer-events-none absolute -inset-[5px] rounded-t-[155px] border border-[#F8E7A1]/70" />

              {/* Mango Leaf, Marigold & Jasmine Toran */}
              <div className="pointer-events-none absolute -top-5 left-2 right-2 z-30">
                <MangoLeafToran className="h-12 w-full sm:h-16" />
              </div>

              {/* Hanging Colourful Flower Garlands */}
              <div className="pointer-events-none absolute -left-4 top-12 z-30 sm:-left-7 sm:top-14">
                <RoyalGarland side="left" className="h-32 w-8 sm:h-44 sm:w-11" />
              </div>
              <div className="pointer-events-none absolute -right-4 top-12 z-30 sm:-right-7 sm:top-14">
                <RoyalGarland side="right" className="h-32 w-8 sm:h-44 sm:w-11" />
              </div>

              {/* Warm Illuminated Sanctuary Revealed Inside Doors */}
              <div
                className="pointer-events-none absolute inset-2 flex flex-col items-center justify-center rounded-t-[140px] px-4 text-center"
                style={{
                  background:
                    'radial-gradient(circle at center, #FFF8E7 0%, #F8E7A1 54%, rgba(232,140,36,0.45) 100%)',
                }}
              >
                <Sparkles className="mb-2 h-8 w-8 text-[#801B40] sm:h-10 sm:w-10" />
                <p className="font-script text-4xl text-[#801B40] sm:text-5xl">
                  Welcome Home
                </p>
                <p className="font-telugu mt-1.5 text-lg font-semibold text-[#064E3B]">
                  సుస్వాగతం
                </p>
              </div>

              {/* Left Carved Wooden Door */}
              <motion.div
                initial={{ rotateY: 0 }}
                animate={{ rotateY: isDoorsOpen ? -114 : 0 }}
                transition={{ duration: 1.55, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformOrigin: 'left center', transformStyle: 'preserve-3d' }}
                className="teak-door relative z-20 flex w-1/2 flex-col justify-between rounded-tl-[138px] border-r border-[#D4AF37]/75 p-2 shadow-inner sm:p-3.5"
              >
                <div className="flex flex-1 flex-col justify-between rounded-tl-[128px] border-2 border-[#D4AF37]/60 p-1.5 sm:p-2">
                  <div className="mx-auto mt-7 flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#F8E7A1]/70 bg-[#3B1E10]/75 sm:mt-8 sm:h-14 sm:w-14">
                    <div className="h-5 w-5 rotate-45 border border-[#D4AF37] sm:h-6 sm:w-6" />
                  </div>
                  <div className="my-auto flex justify-end pr-0.5 sm:pr-1">
                    <div className="flex flex-col items-center gap-1">
                      <span className="h-2.5 w-2.5 rounded-full bg-[#F8E7A1] shadow" />
                      <span className="h-6 w-6 rounded-full border-[3px] border-[#D4AF37] shadow-md sm:h-7 sm:w-7" />
                    </div>
                  </div>
                  <div className="mx-auto mb-2 h-8 w-full rounded border border-[#D4AF37]/40 bg-[#3B1E10]/50 sm:mb-3 sm:h-10" />
                </div>
              </motion.div>

              {/* Right Carved Wooden Door */}
              <motion.div
                initial={{ rotateY: 0 }}
                animate={{ rotateY: isDoorsOpen ? 114 : 0 }}
                transition={{ duration: 1.55, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformOrigin: 'right center', transformStyle: 'preserve-3d' }}
                className="teak-door relative z-20 flex w-1/2 flex-col justify-between rounded-tr-[138px] border-l border-[#D4AF37]/75 p-2 shadow-inner sm:p-3.5"
              >
                <div className="flex flex-1 flex-col justify-between rounded-tr-[128px] border-2 border-[#D4AF37]/60 p-1.5 sm:p-2">
                  <div className="mx-auto mt-7 flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#F8E7A1]/70 bg-[#3B1E10]/75 sm:mt-8 sm:h-14 sm:w-14">
                    <div className="h-5 w-5 rotate-45 border border-[#D4AF37] sm:h-6 sm:w-6" />
                  </div>
                  <div className="my-auto flex justify-start pl-0.5 sm:pl-1">
                    <div className="flex flex-col items-center gap-1">
                      <span className="h-2.5 w-2.5 rounded-full bg-[#F8E7A1] shadow" />
                      <span className="h-6 w-6 rounded-full border-[3px] border-[#D4AF37] shadow-md sm:h-7 sm:w-7" />
                    </div>
                  </div>
                  <div className="mx-auto mb-2 h-8 w-full rounded border border-[#D4AF37]/40 bg-[#3B1E10]/50 sm:mb-3 sm:h-10" />
                </div>
              </motion.div>

              {/* Royal Metallic Gold Door Plaque */}
              <motion.div
                animate={{ opacity: isDoorsOpen ? 0 : 1, scale: isDoorsOpen ? 0.94 : 1 }}
                transition={{ duration: 0.45 }}
                className="pointer-events-none absolute inset-x-4 top-[19%] z-20 flex flex-col items-center rounded-2xl border-2 border-[#D4AF37] bg-[#064E3B]/94 px-3 py-3.5 text-center shadow-[0_14px_34px_rgba(0,0,0,0.48)] backdrop-blur-sm sm:inset-x-8 sm:py-4"
              >
                <h1
                  className="metallic-gold-text font-royal font-bold tracking-[0.11em]"
                  style={{ fontSize: 'var(--fs-hero-opening)' }}
                >
                  {eventDetails.event.title}
                </h1>
                <div className="my-1.5 h-[1px] w-28 bg-gradient-to-r from-transparent via-[#F8E7A1] to-transparent" />
                <p className="font-display text-base font-semibold leading-snug tracking-wide text-[#FFF8E7] sm:text-lg">
                  {eventDetails.event.hostedBy}
                </p>
              </motion.div>

              {/* Red Silk Ribbon with Golden Edges & Realistic Golden Scissors */}
              <div className="absolute inset-x-0 top-[66%] z-30 flex -translate-y-1/2 items-center justify-center">
                {/* Left Silk Ribbon Half */}
                <motion.div
                  initial={{ x: 0, y: 0, rotate: 0, opacity: 1 }}
                  animate={
                    isCut
                      ? { x: -46, y: 270, rotate: -32, opacity: 0 }
                      : { x: 0, y: 0, rotate: 0, opacity: 1 }
                  }
                  transition={{ duration: 1.05, delay: 0.08, ease: [0.4, 0, 0.2, 1] }}
                  className="h-10 w-1/2 origin-left border-y-2 border-[#F8E7A1] bg-gradient-to-b from-[#B32459] via-[#801B40] to-[#520C26] shadow-[0_8px_22px_rgba(0,0,0,0.48)] sm:h-11"
                />

                {/* Right Silk Ribbon Half */}
                <motion.div
                  initial={{ x: 0, y: 0, rotate: 0, opacity: 1 }}
                  animate={
                    isCut
                      ? { x: 46, y: 270, rotate: 32, opacity: 0 }
                      : { x: 0, y: 0, rotate: 0, opacity: 1 }
                  }
                  transition={{ duration: 1.05, delay: 0.08, ease: [0.4, 0, 0.2, 1] }}
                  className="h-10 w-1/2 origin-right border-y-2 border-[#F8E7A1] bg-gradient-to-b from-[#B32459] via-[#801B40] to-[#520C26] shadow-[0_8px_22px_rgba(0,0,0,0.48)] sm:h-11"
                />

                {/* Golden CTA Button (Dead-Center Over Ribbon) */}
                <div className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center">
                  <motion.button
                    type="button"
                    onClick={handleCutRibbon}
                    disabled={phase !== 'idle'}
                    aria-label="Cut the Ribbon to Enter"
                    whileHover={phase === 'idle' ? { scale: 1.05 } : {}}
                    whileTap={phase === 'idle' ? { scale: 0.96 } : {}}
                    animate={
                      phase !== 'idle'
                        ? { scale: 0.65, opacity: 0, y: 34 }
                        : { scale: [1, 1.035, 1] }
                    }
                    transition={
                      phase !== 'idle'
                        ? { duration: 0.36 }
                        : { duration: 2.3, repeat: Infinity, ease: 'easeInOut' }
                    }
                    className="btn-royal-gold pointer-events-auto flex items-center gap-2 whitespace-nowrap rounded-full border-2 border-[#FFF8E7] px-4 py-2.5 text-xs font-semibold tracking-wide sm:px-6 sm:py-3 sm:text-sm focus:outline-none focus-visible:ring-4 focus-visible:ring-[#F8E7A1]"
                  >
                    <Scissors className="h-4 w-4 text-[#801B40] sm:h-5 sm:w-5" />
                    <span>Cut the Ribbon to Enter</span>
                  </motion.button>
                </div>

                {/* Animated Golden Scissors Cutting the Ribbon */}
                <AnimatePresence>
                  {isCutting && (
                    <motion.div
                      initial={{ x: -135, y: -12, opacity: 0, scale: 0.95 }}
                      animate={{
                        x: phase === 'snip' ? 8 : -16,
                        y: phase === 'snip' ? 0 : -4,
                        opacity: 1,
                        scale: phase === 'snip' ? 1.15 : 1.05,
                      }}
                      exit={{ x: 64, y: 24, opacity: 0, scale: 0.9 }}
                      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                      className="pointer-events-none absolute z-40 drop-shadow-[0_0_18px_rgba(248,231,161,0.8)]"
                    >
                      <GoldenScissors className="h-16 w-24 sm:h-20 sm:w-28" snipping={phase === 'snip'} />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Brass Lamps with Flickering Flames on Both Sides */}
              <div className="pointer-events-none absolute -left-6 bottom-0 z-30 sm:-left-14">
                <BrassDiya className="h-16 w-10 sm:h-28 sm:w-16" />
              </div>
              <div className="pointer-events-none absolute -right-6 bottom-0 z-30 sm:-right-14">
                <BrassDiya className="h-16 w-10 sm:h-28 sm:w-16" />
              </div>
            </div>

            {/* Multicoloured Traditional Rangoli */}
            <div className="relative z-20 mt-1 flex flex-col items-center">
              <MulticolourRangoli className="h-12 w-52 sm:h-16 sm:w-72" />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
