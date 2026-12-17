import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, Home, CalendarPlus } from 'lucide-react';
import { eventConfig } from '../config/eventConfig';
import { CornerFloralFlourish, GoldenDivider } from './FloralDecorations';
import { downloadInvitationCalendar } from '../utils/calendar';

export default function EventDetails() {
  const hasDate = Boolean(eventConfig.schedule.isoDate && eventConfig.schedule.displayDate);
  const hasMuhurtham = Boolean(eventConfig.schedule.muhurthamTime?.trim());

  const cards = [
    {
      icon: Calendar,
      label: 'Auspicious Date',
      primary: eventConfig.schedule.displayDate,
      secondary: eventConfig.schedule.displayDay,
      badgeColor: '#006D77',
    },
    {
      icon: Clock,
      label: 'Auspicious Muhurtham',
      primary: hasMuhurtham ? eventConfig.schedule.muhurthamTime : 'To Be Announced',
      secondary: hasMuhurtham
        ? 'Ceremony Starting Time (IST)'
        : 'Muhurtham timing will be shared soon',
      badgeColor: '#801B40',
    },
    {
      icon: Home,
      label: 'Ceremony',
      primary: 'Griha Pravesham',
      secondary: 'Housewarming Ceremony',
      badgeColor: '#064E3B',
    },
  ];

  return (
    <section
      id="event-details"
      className="silk-teal-bg relative overflow-hidden px-4 py-16 sm:px-8 sm:py-20"
      aria-label="Event Details"
    >
      <div className="mx-auto max-w-5xl">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#F8E7A1]">
            Save The Sacred Date
          </p>
          <h2 className="metallic-gold-text font-royal mt-2 text-3xl font-bold sm:text-4xl">
            Event Details
          </h2>
          <GoldenDivider light className="my-4" />
        </div>

        {/* Custom Indian Architectural Arch-Shaped Cards */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {cards.map((card, idx) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.label}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: idx * 0.12 }}
                className="indian-arch-card group relative flex flex-col items-center border-2 border-[#D4AF37] bg-[#FFF8E7] px-6 pb-8 pt-10 text-center shadow-[0_18px_45px_rgba(0,0,0,0.28)] transition duration-300 hover:-translate-y-1.5"
              >
                {/* Double-Layered Inner Gold Arch Border */}
                <div className="indian-arch-card pointer-events-none absolute inset-2 border border-[#D4AF37]/60" />

                {/* Bottom Corner Floral Flourishes */}
                <CornerFloralFlourish position="bottom-left" className="absolute bottom-1.5 left-1.5 h-12 w-12 opacity-75" />
                <CornerFloralFlourish position="bottom-right" className="absolute bottom-1.5 right-1.5 h-12 w-12 opacity-75" />

                {/* Illustrated Icon Medallion */}
                <div
                  className="relative z-10 flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#D4AF37] bg-[#FFF8E7] shadow-md transition-transform duration-300 group-hover:scale-105"
                  style={{ color: card.badgeColor }}
                >
                  <Icon className="h-7 w-7" />
                </div>

                <p className="relative z-10 mt-4 text-xs font-semibold uppercase tracking-[0.22em] text-[#006D77]">
                  {card.label}
                </p>
                <h3 className="font-display relative z-10 mt-2 text-2xl font-bold text-[#801B40]">
                  {card.primary}
                </h3>
                <p className="font-lora relative z-10 mt-1 text-sm text-[#2F1B25]/80">
                  {card.secondary}
                </p>
              </motion.div>
            );
          })}
        </div>

        {hasDate && (
          <div className="mt-10 flex justify-center">
            <button
              type="button"
              onClick={downloadInvitationCalendar}
              className="btn-royal-gold inline-flex items-center gap-2.5 rounded-full border border-[#FFF8E7]/70 px-7 py-3.5 text-sm font-bold tracking-wide focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F8E7A1]"
            >
              <CalendarPlus className="h-4 w-4 text-[#801B40]" />
              <span>Add to Calendar</span>
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
