import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { eventDetails } from '../config/eventDetails';
import { GoldenDivider, GoldenMandala } from './FloralDecorations';

function getTargetTimestamp() {
  const { isoDate, muhurthamTime24h } = eventDetails.schedule;
  const timePart = muhurthamTime24h ? `${muhurthamTime24h}:00` : '00:00:00';
  return new Date(`${isoDate}T${timePart}+05:30`).getTime();
}

function computeRemaining(targetMs) {
  const diff = Math.max(0, targetMs - Date.now());
  if (diff <= 0 || Number.isNaN(diff)) {
    return { finished: true, days: 0, hours: 0, minutes: 0, seconds: 0 };
  }
  const days = Math.max(0, Math.floor(diff / (1000 * 60 * 60 * 24)));
  const hours = Math.max(0, Math.floor((diff / (1000 * 60 * 60)) % 24));
  const minutes = Math.max(0, Math.floor((diff / (1000 * 60)) % 60));
  const seconds = Math.max(0, Math.floor((diff / 1000) % 60));
  return { finished: false, days, hours, minutes, seconds };
}

export default function CountdownTimer() {
  const targetMs = getTargetTimestamp();
  const [timeLeft, setTimeLeft] = useState(() => computeRemaining(targetMs));
  const hasMuhurtham = Boolean(eventDetails.schedule.muhurthamTime24h?.trim());

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft(computeRemaining(targetMs));
    }, 1000);
    return () => clearInterval(interval);
  }, [targetMs]);

  const units = [
    { label: 'Days', value: timeLeft.days },
    { label: 'Hours', value: timeLeft.hours },
    { label: 'Minutes', value: timeLeft.minutes },
    { label: 'Seconds', value: timeLeft.seconds },
  ];

  return (
    <>
      <section
        id="countdown"
        className="silk-sapphire-bg relative overflow-hidden px-4 py-16 text-center sm:px-8 sm:py-20"
        aria-label="Countdown to Our New Beginning"
      >
        {/* Subtle Golden Mandala Backdrop */}
        <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
          <GoldenMandala className="h-[520px] w-[520px] sm:h-[700px] sm:w-[700px]" opacity={0.14} />
        </div>

        {/* Soft Glowing Golden Dots */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          {[12, 24, 38, 62, 78, 89].map((left, idx) => (
            <span
              key={left}
              className="absolute h-2 w-2 rounded-full bg-[#F8E7A1] opacity-55 shadow-[0_0_12px_#F8E7A1]"
              style={{ left: `${left}%`, top: `${18 + (idx % 3) * 28}%` }}
            />
          ))}
        </div>

        <div className="relative z-10 mx-auto max-w-4xl">
          <p className="font-ui text-xs font-semibold uppercase tracking-[0.28em] text-[#F8E7A1]">
            Every Moment Brings Us Closer
          </p>
          <h2 className="metallic-gold-text font-royal type-section mt-2 font-bold">
            Countdown to Our New Beginning
          </h2>
          <GoldenDivider light className="my-5" />

          {timeLeft.finished ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="mx-auto mt-6 inline-flex items-center gap-3 rounded-2xl border-2 border-[#D4AF37] bg-[#102954]/92 px-7 py-5 shadow-[0_14px_40px_rgba(0,0,0,0.35)]"
            >
              <Sparkles className="h-6 w-6 text-[#F8E7A1]" />
              <p className="metallic-gold-text font-royal text-2xl font-bold sm:text-3xl">
                The Auspicious Moment Has Arrived!
              </p>
              <Sparkles className="h-6 w-6 text-[#F8E7A1]" />
            </motion.div>
          ) : (
            <div className="mt-8 grid grid-cols-2 gap-3.5 sm:grid-cols-4 sm:gap-6">
              {units.map((unit) => {
                const formatted = String(unit.value).padStart(2, '0');
                return (
                  <div
                    key={unit.label}
                    className="relative flex flex-col items-center justify-center overflow-hidden rounded-2xl border-2 border-[#D4AF37] bg-gradient-to-b from-[#20498E]/92 to-[#102750]/96 px-3 py-6 shadow-[0_14px_34px_rgba(0,0,0,0.34)] backdrop-blur-sm"
                  >
                    <div className="pointer-events-none absolute inset-1.5 rounded-xl border border-[#F8E7A1]/32" />
                    <div className="relative h-12 w-full overflow-hidden sm:h-14">
                      <AnimatePresence mode="popLayout" initial={false}>
                        <motion.span
                          key={formatted}
                          initial={{ y: -22, opacity: 0 }}
                          animate={{ y: 0, opacity: 1 }}
                          exit={{ y: 22, opacity: 0 }}
                          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                          className="metallic-gold-text font-playfair block text-4xl font-bold leading-none tabular-nums sm:text-5xl"
                        >
                          {formatted}
                        </motion.span>
                      </AnimatePresence>
                    </div>
                    <span className="font-ui mt-1.5 text-xs font-semibold uppercase tracking-[0.22em] text-[#FFF8E7]">
                      {unit.label}
                    </span>
                  </div>
                );
              })}
            </div>
          )}

          <p className="font-lora mt-6 text-xs font-medium tracking-wide text-[#E8DDF5] sm:text-sm">
            {hasMuhurtham
              ? `${eventDetails.schedule.displayDateFull} • ${eventDetails.schedule.muhurthamTime} IST`
              : `Countdown to the Event Day • ${eventDetails.schedule.displayDateFull} (${eventDetails.schedule.timezone})`}
          </p>
        </div>
      </section>
      <div className="zari-seam" aria-hidden="true" />
    </>
  );
}
