import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, Home, CalendarPlus } from 'lucide-react';
import { eventDetails } from '../config/eventDetails';
import { CornerFloralFlourish, GoldenDivider } from './FloralDecorations';
import { downloadInvitationCalendar } from '../utils/calendar';

export default function EventDetails() {
  const hasDate = Boolean(eventDetails.schedule.isoDate && eventDetails.schedule.displayDate);
  const hasMuhurtham = Boolean(eventDetails.schedule.muhurthamTime?.trim());

  const cards = [
    {
      icon: Calendar,
      label: 'Auspicious Date',
      primary: eventDetails.schedule.displayDate,
      secondary: eventDetails.schedule.displayDay,
      badgeColor: '#006D77',
      usePlayfair: true,
    },
    {
      icon: Clock,
      label: 'Auspicious Muhurtam',
      primary: hasMuhurtham ? eventDetails.schedule.muhurthamTime : 'To Be Announced',
      secondary: hasMuhurtham ? eventDetails.schedule.muhurthamTeluguLabel : 'Muhurtham timing will be shared soon',
      tertiary: hasMuhurtham ? eventDetails.schedule.muhurthamTeluguTime : '',
      badgeColor: '#801B40',
      usePlayfair: hasMuhurtham,
      isTeluguSecondary: hasMuhurtham,
    },
    {
      icon: Home,
      label: 'Ceremony',
      primary: 'Griha Pravesham',
      secondary: 'Housewarming Ceremony',
      badgeColor: '#064E3B',
      usePlayfair: false,
    },
  ];

  return (
    <>
      <section
        id="event-details"
        className="silk-teal-bg relative overflow-hidden px-4 py-16 sm:px-8 sm:py-20"
        aria-label="Event Details"
      >
        <div className="mx-auto max-w-5xl">
          <div className="text-center">
            <p className="font-ui text-xs font-semibold uppercase tracking-[0.28em] text-[#F8E7A1]">
              Save The Sacred Date
            </p>
            <h2 className="metallic-gold-text font-royal type-section mt-2 font-bold">
              Event Details
            </h2>
            <GoldenDivider light className="my-4" />
          </div>

          {/* Indian Architectural Arch-Shaped Cards */}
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
                  {/* Double-Layered Inner Antique Gold Arch Border */}
                  <div className="indian-arch-card pointer-events-none absolute inset-2 border border-[#D4AF37]/65" />

                  <CornerFloralFlourish position="bottom-left" className="absolute bottom-1.5 left-1.5 h-12 w-12 opacity-75" />
                  <CornerFloralFlourish position="bottom-right" className="absolute bottom-1.5 right-1.5 h-12 w-12 opacity-75" />

                  <div
                    className="relative z-10 flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#D4AF37] bg-[#FFF8E7] shadow-md transition-transform duration-300 group-hover:scale-105"
                    style={{ color: card.badgeColor }}
                  >
                    <Icon className="h-7 w-7" />
                  </div>

                  <p className="font-ui relative z-10 mt-4 text-xs font-semibold uppercase tracking-[0.22em] text-[#006D77]">
                    {card.label}
                  </p>
                  <h3
                    className={`${
                      card.usePlayfair ? 'font-playfair' : 'font-display'
                    } relative z-10 mt-2 text-2xl font-bold text-[#801B40]`}
                  >
                    {card.primary}
                  </h3>
                  <p
                    className={`${
                      card.isTeluguSecondary ? 'font-telugu font-semibold text-[#801B40]' : 'font-lora text-[#2F1B25]/85'
                    } relative z-10 mt-1.5 text-sm leading-relaxed`}
                  >
                    {card.secondary}
                  </p>
                  {card.tertiary && (
                    <p className="font-telugu relative z-10 mt-0.5 text-sm font-medium text-[#006D77]">
                      {card.tertiary}
                    </p>
                  )}
                </motion.div>
              );
            })}
          </div>

          {hasDate && (
            <div className="mt-10 flex justify-center">
              <button
                type="button"
                onClick={downloadInvitationCalendar}
                className="btn-royal-gold type-btn inline-flex items-center gap-2.5 rounded-full border border-[#FFF8E7]/75 px-7 py-3.5 font-semibold tracking-wide focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F8E7A1]"
              >
                <CalendarPlus className="h-4 w-4 text-[#801B40]" />
                <span>Add to Calendar</span>
              </button>
            </div>
          )}
        </div>
      </section>
      <div className="zari-seam" aria-hidden="true" />
    </>
  );
}
