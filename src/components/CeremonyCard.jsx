import React from 'react';
import { motion } from 'framer-motion';
import { Clock } from 'lucide-react';
import { CeremonyIllustration } from './CeremonyIllustrations';

export default function CeremonyCard({ ceremony, index }) {
  const isEven = index % 2 === 0;
  const hasTime = Boolean(ceremony.time && ceremony.time.trim());
  const theme = ceremony.theme;

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.55, delay: 0.04 }}
      className={`relative flex items-start gap-4 md:items-center md:gap-0 ${
        isEven ? 'md:flex-row' : 'md:flex-row-reverse'
      }`}
    >
      {/* Golden Ornamental Timeline Node */}
      <div
        className="relative z-10 mt-6 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-[#D4AF37] text-xs font-bold shadow-[0_0_0_5px_#FFF8E7,0_6px_16px_rgba(0,0,0,0.18)] md:absolute md:left-1/2 md:top-1/2 md:mt-0 md:-translate-x-1/2 md:-translate-y-1/2"
        style={{ backgroundColor: theme.badgeBg, color: theme.badgeText }}
      >
        {ceremony.number}
      </div>

      {/* Distinctively Coloured Ornamental Card */}
      <div className={`w-full md:w-[calc(50%-2.75rem)] ${isEven ? 'md:pr-2' : 'md:pl-2'}`}>
        <div
          className="group relative overflow-hidden rounded-3xl border-2 p-5 shadow-[0_14px_36px_rgba(47,27,37,0.1)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_44px_rgba(47,27,37,0.16)] sm:p-6"
          style={{
            background: theme.cardBg,
            borderColor: theme.border,
          }}
        >
          {/* Inner Champagne Gold Hairline Frame */}
          <div className="pointer-events-none absolute inset-2 rounded-[20px] border border-[#D4AF37]/45" />

          {/* Unique Corner Floral Motif */}
          <svg
            viewBox="0 0 64 64"
            fill="none"
            className={`pointer-events-none absolute top-1.5 h-10 w-10 opacity-75 ${
              isEven ? 'right-1.5' : 'left-1.5 scale-x-[-1]'
            }`}
            aria-hidden="true"
          >
            <path d="M54 10 C42 10, 36 18, 42 26 C50 28, 56 20, 54 10Z" fill={theme.accent} fillOpacity="0.22" />
            <circle cx="48" cy="16" r="4.5" fill={theme.border} fillOpacity="0.7" />
            <circle cx="48" cy="16" r="2" fill="#FFF8E7" />
          </svg>

          <div className="relative z-10 flex flex-col items-center gap-4 text-center sm:flex-row sm:text-left">
            {/* Miniature-Style Custom SVG Illustration */}
            <div className="shrink-0 rounded-2xl border border-[#D4AF37]/60 bg-[#FFF8E7]/85 p-2 shadow-sm transition-transform duration-300 group-hover:scale-105">
              <CeremonyIllustration
                ceremonyKey={ceremony.key}
                className="h-22 w-22 sm:h-24 sm:w-24"
              />
            </div>

            <div className="flex-1">
              <div className="flex flex-wrap items-center justify-center gap-2 sm:justify-start">
                <span
                  className="rounded-full border border-[#D4AF37]/60 px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider shadow-sm"
                  style={{ backgroundColor: theme.badgeBg, color: theme.badgeText }}
                >
                  Ritual {ceremony.number}
                </span>
                {hasTime && (
                  <span
                    className="inline-flex items-center gap-1 rounded-full bg-[#FFF8E7]/90 px-2.5 py-0.5 text-xs font-semibold shadow-sm"
                    style={{ color: theme.titleColor }}
                  >
                    <Clock className="h-3 w-3" />
                    {ceremony.time}
                  </span>
                )}
              </div>

              <h3
                className="font-display mt-2 text-xl font-bold sm:text-2xl"
                style={{ color: theme.titleColor }}
              >
                {ceremony.englishName}
              </h3>
              <p
                className="font-telugu mt-0.5 text-sm font-semibold sm:text-base"
                style={{ color: theme.subColor }}
              >
                {ceremony.teluguName}
              </p>
              <p className="font-lora mt-2 text-sm leading-relaxed text-[#2F1B25]/90">
                {ceremony.description}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="hidden md:block md:w-[calc(50%-2.75rem)]" />
    </motion.article>
  );
}
