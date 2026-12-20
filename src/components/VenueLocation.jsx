import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Navigation, Copy, Check } from 'lucide-react';
import { eventDetails } from '../config/eventDetails';
import { CornerFloralFlourish, GoldenDivider } from './FloralDecorations';

export default function VenueLocation() {
  const [copied, setCopied] = useState(false);
  const { heading, name, addressLines, fullAddress, googleMapsUrl, mapEmbedUrl } =
    eventDetails.venue;

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(fullAddress);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = fullAddress;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2600);
  };

  return (
    <>
      <section
        id="venue-location"
        className="silk-wine-bg relative overflow-hidden px-4 py-16 sm:px-8 sm:py-20"
        aria-label="Venue and Location"
      >
        <div className="mx-auto max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65 }}
            className="animate-gold-border relative overflow-hidden rounded-b-[32px] rounded-t-[160px] border-2 border-[#C98E7D] bg-gradient-to-b from-[#FFF8E7] via-[#FDF0F5] to-[#F7D8E4] px-6 pb-12 pt-14 text-center sm:px-14"
          >
            {/* Inner Rose Gold & Champagne Gold Frame */}
            <div className="pointer-events-none absolute inset-3 rounded-b-[24px] rounded-t-[148px] border border-[#D4AF37]/72" />

            <CornerFloralFlourish position="bottom-left" className="absolute bottom-2 left-2 h-16 w-16" />
            <CornerFloralFlourish position="bottom-right" className="absolute bottom-2 right-2 h-16 w-16" />

            <div className="relative z-10 flex flex-col items-center">
              {/* Architectural Palace Arch Line Artwork */}
              <svg
                viewBox="0 0 220 68"
                fill="none"
                className="mb-2 h-14 w-48 opacity-85"
                aria-hidden="true"
              >
                <path d="M18 62 H202" stroke="#C98E7D" strokeWidth="1.5" />
                <path d="M40 62 V38 Q62 24 84 38 V62" stroke="#801B40" strokeWidth="1.4" fill="none" />
                <path d="M136 62 V38 Q158 24 180 38 V62" stroke="#801B40" strokeWidth="1.4" fill="none" />
                <path d="M84 62 V30 Q110 10 136 30 V62" stroke="#D4AF37" strokeWidth="1.8" fill="#FFF8E7" />
              </svg>

              <div className="-mt-10 flex h-14 w-14 items-center justify-center rounded-full border-2 border-[#D4AF37] bg-[#801B40] text-[#F8E7A1] shadow-lg">
                <MapPin className="h-6 w-6" />
              </div>

              <p className="font-ui mt-4 text-xs font-semibold uppercase tracking-[0.26em] text-[#801B40]">
                Join Us At Our New Home
              </p>
              <h2 className="metallic-gold-text-dark font-royal type-section mt-1 font-bold">
                {heading}
              </h2>

              <GoldenDivider className="my-4" />

              <h3 className="font-playfair text-2xl font-bold text-[#801B40] sm:text-3xl">
                {name}
              </h3>

              <address className="font-lora type-body mt-2.5 not-italic text-[#2F1B25]">
                {addressLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </address>

              {/* Premium Gold & Wine Action Buttons */}
              <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
                {googleMapsUrl && (
                  <a
                    href={googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-royal-gold type-btn inline-flex items-center gap-2 rounded-full border border-[#FFF8E7] px-6 py-3 font-semibold focus:outline-none focus-visible:ring-2 focus-visible:ring-[#801B40]"
                  >
                    <Navigation className="h-4 w-4 text-[#801B40]" />
                    <span>Get Directions</span>
                  </a>
                )}

                <button
                  type="button"
                  onClick={handleCopyAddress}
                  className="type-btn inline-flex items-center gap-2 rounded-full border-2 border-[#801B40] bg-[#801B40] px-6 py-3 font-semibold text-[#FFF8E7] shadow-md transition hover:bg-[#5F122E] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-[#F8E7A1]" />
                      <span>Address Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 text-[#F8E7A1]" />
                      <span>Copy Address</span>
                    </>
                  )}
                </button>
              </div>

              {copied && (
                <p className="font-ui mt-3 text-xs font-semibold text-[#064E3B]" role="status">
                  Complete venue address copied to your clipboard.
                </p>
              )}

              {mapEmbedUrl && (
                <div className="mt-8 w-full overflow-hidden rounded-2xl border-2 border-[#D4AF37] shadow-inner">
                  <iframe
                    title="Google Map — Venue Location"
                    src={mapEmbedUrl}
                    className="h-64 w-full border-0 sm:h-80"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </section>
      <div className="zari-seam" aria-hidden="true" />
    </>
  );
}
