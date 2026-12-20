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
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: 0.55, delay: 0.04 }}
      className={`relative flex items-start gap-3.5 sm:gap-4 md:items-center md:gap-0 ${
        isEven ? 'md:flex-row' : 'md:flex-row-reverse'
      }`}
    >
      {/* Golden Ornamental Timeline Node */}
      <div
        className="font-playfair relative z-10 mt-6 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-[#D4AF37] text-sm font-bold shadow-[0_0_0_5px_#FFF8E7,0_6px_18px_rgba(0,0,0,0.2)] md:absolute md:left-1/2 md:top-1/2 md:mt-0 md:-translate-x-1/2 md:-translate-y-1/2"
        style={{ backgroundColor: theme.badgeBg, color: theme.badgeText }}
      >
        {ceremony.number}
      </div>

      {/* Indian Architectural Arch-Shaped Ceremony Card */}
      <div className={`min-w-0 flex-1 md:w-[calc(50%-2.75rem)] md:flex-none ${isEven ? 'md:pr-2' : 'md:pl-2'}`}>
        <div
          className="ceremony-arch-card group relative overflow-hidden border-2 p-5 shadow-[0_14px_36px_rgba(47,27,37,0.12)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_46px_rgba(47,27,37,0.18)] sm:p-6"
          style={{
            background: theme.cardBg,
            borderColor: theme.border,
          }}
        >
          {/* Inner Champagne Gold Hairline Arch Frame */}
          <div className="ceremony-arch-card pointer-events-none absolute inset-2 border border-[#D4AF37]/55" />

          {/* Floral Decorative Corner Motifs */}
          <svg
            viewBox="0 0 64 64"
            fill="none"
            className="pointer-events-none absolute bottom-1.5 right-1.5 h-10 w-10 opacity-75"
            aria-hidden="true"
          >
            <path d="M54 54 C42 54, 36 46, 42 38 C50 36, 56 44, 54 54Z" fill={theme.accent} fillOpacity="0.22" />
            <circle cx="48" cy="48" r="4.5" fill={theme.border} fillOpacity="0.72" />
            <circle cx="48" cy="48" r="2" fill="#FFF8E7" />
          </svg>
          <svg
            viewBox="0 0 64 64"
            fill="none"
            className="pointer-events-none absolute bottom-1.5 left-1.5 h-10 w-10 scale-x-[-1] opacity-65"
            aria-hidden="true"
          >
            <path d="M54 54 C42 54, 36 46, 42 38 C50 36, 56 44, 54 54Z" fill={theme.accent} fillOpacity="0.2" />
            <circle cx="48" cy="48" r="4" fill={theme.border} fillOpacity="0.68" />
            <circle cx="48" cy="48" r="1.8" fill="#FFF8E7" />
          </svg>

          <div className="relative z-10 flex flex-col items-center gap-4 text-center sm:flex-row sm:text-left">
            {/* Traditional Custom SVG Illustration */}
            <div className="shrink-0 rounded-2xl border-2 border-[#D4AF37]/70 bg-[#FFF8E7]/90 p-2 shadow-sm transition-transform duration-300 group-hover:scale-105">
              <CeremonyIllustration
                ceremonyKey={ceremony.key}
                className="h-20 w-20 sm:h-24 sm:w-24"
              />
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center justify-center gap-2 sm:justify-start">
                <span
                  className="font-playfair rounded-full border border-[#D4AF37]/70 px-3 py-0.5 text-[11px] font-bold tracking-wider shadow-sm"
                  style={{ backgroundColor: theme.badgeBg, color: theme.badgeText }}
                >
                  {ceremony.number}
                </span>
                {hasTime && (
                  <span
                    className="font-ui inline-flex items-center gap-1 rounded-full bg-[#FFF8E7]/92 px-2.5 py-0.5 text-xs font-semibold shadow-sm"
                    style={{ color: theme.titleColor }}
                  >
                    <Clock className="h-3 w-3" />
                    {ceremony.time}
                  </span>
                )}
              </div>

              <h3
                className="font-display mt-2 text-2xl font-bold leading-tight"
                style={{ color: theme.titleColor }}
              >
                {ceremony.englishName}
              </h3>
              <p
                className="font-telugu mt-0.5 text-base font-semibold"
                style={{ color: theme.subColor }}
              >
                {ceremony.teluguName}
              </p>
              <p className="font-lora mt-2 text-[0.95rem] leading-relaxed text-[#2F1B25]/92">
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
