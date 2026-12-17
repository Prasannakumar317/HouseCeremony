import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Scissors, Sparkles, FastForward } from 'lucide-react';
import { eventConfig } from '../config/eventConfig';
import {
  LordGaneshaIllustration,
  MangoLeafToran,
  RoyalGarland,
  BrassDiya,
  MulticolourRangoli,
  PeacockIllustration,
  TempleBell,
  GoldenMandala,
  AmbientPetalsAndParticles,
} from './FloralDecorations';

export default function RibbonOpening({ onComplete, onStartMusic }) {
  const [phase, setPhase] = useState('idle'); // 'idle' | 'cutting' | 'opening' | 'done'
  const prefersReducedMotion = useReducedMotion();

  const handleCutRibbon = () => {
    if (phase !== 'idle') return;
    onStartMusic?.();

    if (prefersReducedMotion) {
      setPhase('done');
      onComplete?.();
      return;
    }

    setPhase('cutting');
    setTimeout(() => setPhase('opening'), 900);
    setTimeout(() => {
      setPhase('done');
      onComplete?.();
    }, 2650);
  };

  const handleSkip = () => {
    setPhase('done');
    onComplete?.();
  };

  const isCut = phase === 'cutting' || phase === 'opening' || phase === 'done';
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
          {/* Ambient Rotating Golden Mandala Backdrop */}
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden">
            <GoldenMandala className="h-[540px] w-[540px] sm:h-[720px] sm:w-[720px]" opacity={0.14} />
          </div>

          {/* Warm Golden Glow Radiating From Inside When Doors Open */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: isDoorsOpen ? 1 : 0 }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
            className="pointer-events-none absolute inset-0 z-10 bg-[radial-gradient(circle_at_center,_#FFF8E7_0%,_#F8E7A1/55_32%,_#E88C24/25_65%,_transparent_100%)]"
          />

          {/* Maroon Velvet Silk Curtains on Left & Right Edges */}
          <motion.div
            animate={{ x: isDoorsOpen ? '-45%' : '0%' }}
            transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
            className="velvet-curtain pointer-events-none fixed inset-y-0 left-0 z-20 hidden w-12 border-r-2 border-[#D4AF37]/75 sm:block md:w-20 lg:w-28"
          />
          <motion.div
            animate={{ x: isDoorsOpen ? '45%' : '0%' }}
            transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
            className="velvet-curtain pointer-events-none fixed inset-y-0 right-0 z-20 hidden w-12 border-l-2 border-[#D4AF37]/75 sm:block md:w-20 lg:w-28"
          />

          {/* Subtle Golden Glowing Particles + Celebration Petal Shower */}
          <AmbientPetalsAndParticles burst={isDoorsOpen} count={isDoorsOpen ? 44 : 10} />

          {/* Top Controls & Hanging Temple Bells */}
          <div className="relative z-40 flex w-full items-start justify-between px-4 pt-3 sm:px-8 sm:pt-4">
            <div className="flex items-start gap-2 sm:gap-4">
              <TempleBell className="h-14 w-8 sm:h-20 sm:w-10" />
              <TempleBell className="hidden h-16 w-8 sm:block" delayed />
            </div>

            <div className="flex items-center gap-3">
              <TempleBell className="hidden h-16 w-8 sm:block" delayed />
              <button
                type="button"
                onClick={handleSkip}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/75 bg-[#064E3B]/85 px-3.5 py-1.5 text-xs font-medium text-[#FFF8E7] shadow-md backdrop-blur-sm transition hover:border-[#F8E7A1] hover:bg-[#801B40] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F8E7A1]"
              >
                <span>Skip Animation</span>
                <FastForward className="h-3.5 w-3.5 text-[#F8E7A1]" />
              </button>
            </div>
          </div>

          {/* Main Palace Entrance Assembly */}
          <div className="relative z-30 flex w-full max-w-3xl flex-1 flex-col items-center justify-center px-3 pb-2 sm:px-8">
            {/* Top Invocation & Metallic Gold Welcome Header */}
            <motion.div
              animate={{ opacity: isDoorsOpen ? 0.25 : 1, y: isDoorsOpen ? -14 : 0 }}
              transition={{ duration: 0.7 }}
              className="mb-2 flex flex-col items-center text-center"
            >
              <div className="flex items-center justify-center gap-2 sm:gap-5">
                <PeacockIllustration side="left" className="hidden h-16 w-20 sm:block" />
                <LordGaneshaIllustration className="h-16 w-16 sm:h-20 sm:w-20" framed />
                <PeacockIllustration side="right" className="hidden h-16 w-20 sm:block" />
              </div>

              <p className="font-telugu mt-1 text-sm font-semibold tracking-wide text-[#F8E7A1] drop-shadow sm:text-base">
                {eventConfig.event.invocation}
              </p>
              <p className="font-display mt-0.5 text-xs font-semibold uppercase tracking-[0.24em] text-[#F7D8E4] sm:text-sm">
                {eventConfig.event.welcomeLine}
              </p>
            </motion.div>

            {/* Ornamental Golden Doorway Arch & Carved Teak Double Doors */}
            <div
              className="relative flex w-full max-w-[460px] flex-1 max-h-[500px] min-h-[345px] items-stretch justify-center rounded-t-[160px] border-[5px] border-[#D4AF37] bg-[#2D140A] p-2 shadow-[0_24px_70px_rgba(0,0,0,0.55),0_0_40px_rgba(212,175,55,0.25)]"
              style={{ perspective: '1500px' }}
            >
              {/* Double Metallic Arch Outline */}
              <div className="pointer-events-none absolute -inset-[5px] rounded-t-[164px] border border-[#F8E7A1]/65" />

              {/* Mango Leaf, Marigold, Jasmine & Rose Toran */}
              <div className="pointer-events-none absolute -top-5 left-2 right-2 z-30">
                <MangoLeafToran className="h-14 w-full sm:h-16" />
              </div>

              {/* Hanging Colourful Flower Garlands on Pillars */}
              <div className="pointer-events-none absolute -left-5 top-14 z-30 sm:-left-7">
                <RoyalGarland side="left" className="h-36 w-9 sm:h-44 sm:w-11" />
              </div>
              <div className="pointer-events-none absolute -right-5 top-14 z-30 sm:-right-7">
                <RoyalGarland side="right" className="h-36 w-9 sm:h-44 sm:w-11" />
              </div>

              {/* Warm Illuminated Palace Hall Behind the Doors */}
              <div className="pointer-events-none absolute inset-2 flex flex-col items-center justify-center rounded-t-[150px] bg-[radial-gradient(circle_at_center,_#FFF8E7_0%,_#F8E7A1_52%,_#E88C24/35_100%)] text-center">
                <Sparkles className="mb-2 h-9 w-9 text-[#801B40]" />
                <p className="font-script text-4xl text-[#801B40] sm:text-5xl">
                  Welcome Home
                </p>
                <p className="font-telugu mt-1 text-base font-semibold text-[#064E3B]">
                  సుస్వాగతం
                </p>
              </div>

              {/* Left Carved Teak Door */}
              <motion.div
                initial={{ rotateY: 0 }}
                animate={{ rotateY: isDoorsOpen ? -112 : 0 }}
                transition={{ duration: 1.55, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformOrigin: 'left center', transformStyle: 'preserve-3d' }}
                className="teak-door relative z-20 flex w-1/2 flex-col justify-between rounded-tl-[148px] border-r border-[#D4AF37]/70 p-2.5 shadow-inner sm:p-3.5"
              >
                <div className="flex flex-1 flex-col justify-between rounded-tl-[138px] border-2 border-[#D4AF37]/55 p-2">
                  <div className="mx-auto mt-8 flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#F8E7A1]/65 bg-[#3B1E10]/70 sm:h-14 sm:w-14">
                    <div className="h-6 w-6 rotate-45 border border-[#D4AF37]" />
                  </div>
                  <div className="my-auto flex justify-end pr-1">
                    <div className="flex flex-col items-center gap-1">
                      <span className="h-2.5 w-2.5 rounded-full bg-[#F8E7A1] shadow" />
                      <span className="h-7 w-7 rounded-full border-[3px] border-[#D4AF37] shadow-md" />
                    </div>
                  </div>
                  <div className="mx-auto mb-3 h-10 w-full rounded border border-[#D4AF37]/35 bg-[#3B1E10]/45" />
                </div>
              </motion.div>

              {/* Right Carved Teak Door */}
              <motion.div
                initial={{ rotateY: 0 }}
                animate={{ rotateY: isDoorsOpen ? 112 : 0 }}
                transition={{ duration: 1.55, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformOrigin: 'right center', transformStyle: 'preserve-3d' }}
                className="teak-door relative z-20 flex w-1/2 flex-col justify-between rounded-tr-[148px] border-l border-[#D4AF37]/70 p-2.5 shadow-inner sm:p-3.5"
              >
                <div className="flex flex-1 flex-col justify-between rounded-tr-[138px] border-2 border-[#D4AF37]/55 p-2">
                  <div className="mx-auto mt-8 flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#F8E7A1]/65 bg-[#3B1E10]/70 sm:h-14 sm:w-14">
                    <div className="h-6 w-6 rotate-45 border border-[#D4AF37]" />
                  </div>
                  <div className="my-auto flex justify-start pl-1">
                    <div className="flex flex-col items-center gap-1">
                      <span className="h-2.5 w-2.5 rounded-full bg-[#F8E7A1] shadow" />
                      <span className="h-7 w-7 rounded-full border-[3px] border-[#D4AF37] shadow-md" />
                    </div>
                  </div>
                  <div className="mx-auto mb-3 h-10 w-full rounded border border-[#D4AF37]/35 bg-[#3B1E10]/45" />
                </div>
              </motion.div>

              {/* Royal Metallic Gold Door Plaque */}
              <motion.div
                animate={{ opacity: isDoorsOpen ? 0 : 1, scale: isDoorsOpen ? 0.94 : 1 }}
                transition={{ duration: 0.45 }}
                className="pointer-events-none absolute inset-x-6 top-[22%] z-20 flex flex-col items-center rounded-2xl border border-[#D4AF37] bg-[#064E3B]/92 px-4 py-4 text-center shadow-[0_12px_32px_rgba(0,0,0,0.45)] backdrop-blur-sm sm:inset-x-10"
              >
                <h1 className="metallic-gold-text font-royal text-xl font-bold tracking-[0.14em] sm:text-2xl">
                  {eventConfig.event.title}
                </h1>
                <div className="my-1.5 h-[1px] w-28 bg-gradient-to-r from-transparent via-[#F8E7A1] to-transparent" />
                <p className="font-display text-base font-semibold tracking-wider text-[#FFF8E7] sm:text-lg">
                  {eventConfig.event.hostedBy}
                </p>
              </motion.div>

              {/* Red Velvet Ribbon with Metallic Gold Borders & Golden Scissors */}
              <div className="absolute inset-x-0 top-[63%] z-30 flex -translate-y-1/2 items-center justify-center">
                {/* Left Velvet Ribbon */}
                <motion.div
                  initial={{ x: 0, y: 0, rotate: 0, opacity: 1 }}
                  animate={
                    isCut
                      ? { x: -38, y: 260, rotate: -28, opacity: 0 }
                      : { x: 0, y: 0, rotate: 0, opacity: 1 }
                  }
                  transition={{ duration: 1.05, delay: 0.4, ease: [0.4, 0, 0.2, 1] }}
                  className="h-10 w-1/2 origin-left border-y-2 border-[#F8E7A1] bg-gradient-to-b from-[#A62253] via-[#801B40] to-[#560D28] shadow-[0_8px_20px_rgba(0,0,0,0.45)]"
                />

                {/* Right Velvet Ribbon */}
                <motion.div
                  initial={{ x: 0, y: 0, rotate: 0, opacity: 1 }}
                  animate={
                    isCut
                      ? { x: 38, y: 260, rotate: 28, opacity: 0 }
                      : { x: 0, y: 0, rotate: 0, opacity: 1 }
                  }
                  transition={{ duration: 1.05, delay: 0.4, ease: [0.4, 0, 0.2, 1] }}
                  className="h-10 w-1/2 origin-right border-y-2 border-[#F8E7A1] bg-gradient-to-b from-[#A62253] via-[#801B40] to-[#560D28] shadow-[0_8px_20px_rgba(0,0,0,0.45)]"
                />

                {/* Animated Golden CTA Button */}
                <motion.button
                  type="button"
                  onClick={handleCutRibbon}
                  disabled={phase !== 'idle'}
                  aria-label="Cut the Ribbon and Enter"
                  whileHover={phase === 'idle' ? { scale: 1.06 } : {}}
                  whileTap={phase === 'idle' ? { scale: 0.96 } : {}}
                  animate={
                    isCut
                      ? { scale: 0.65, opacity: 0, y: 36 }
                      : { scale: [1, 1.04, 1] }
                  }
                  transition={
                    isCut
                      ? { duration: 0.45, delay: 0.22 }
                      : { duration: 2.2, repeat: Infinity, ease: 'easeInOut' }
                  }
                  className="btn-royal-gold absolute z-30 flex items-center gap-2 rounded-full border-2 border-[#FFF8E7] px-5 py-2.5 text-xs font-bold tracking-wider uppercase sm:px-6 sm:py-3 sm:text-sm focus:outline-none focus-visible:ring-4 focus-visible:ring-[#F8E7A1]"
                >
                  <Scissors className="h-4 w-4 text-[#801B40] sm:h-5 sm:w-5" />
                  <span>Cut the Ribbon &amp; Enter</span>
                </motion.button>

                {/* Realistic Golden Scissors Animation */}
                <AnimatePresence>
                  {phase === 'cutting' && (
                    <motion.div
                      initial={{ x: -115, y: -42, rotate: -38, scale: 1.1, opacity: 0 }}
                      animate={{
                        x: [-115, -6, 26],
                        y: [-42, -2, 18],
                        rotate: [-38, -8, 14],
                        scale: [1.1, 1.4, 1],
                        opacity: [0, 1, 0],
                      }}
                      transition={{ duration: 0.82, ease: 'easeInOut' }}
                      className="pointer-events-none absolute z-40 flex items-center justify-center rounded-full border-2 border-[#F8E7A1] bg-[#801B40]/95 p-3 shadow-[0_0_25px_rgba(248,231,161,0.75)]"
                    >
                      <Scissors className="h-7 w-7 text-[#F8E7A1]" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Brass Diyas on Both Sides */}
              <div className="pointer-events-none absolute -left-8 bottom-0 z-30 sm:-left-14">
                <BrassDiya className="h-20 w-12 sm:h-28 sm:w-16" />
              </div>
              <div className="pointer-events-none absolute -right-8 bottom-0 z-30 sm:-right-14">
                <BrassDiya className="h-20 w-12 sm:h-28 sm:w-16" />
              </div>
            </div>

            {/* Multicoloured Threshold Rangoli */}
            <div className="relative z-20 mt-1 flex flex-col items-center">
              <MulticolourRangoli className="h-14 w-56 sm:h-16 sm:w-72" />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
