import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Image as ImageIcon, X, ChevronLeft, ChevronRight, Expand } from 'lucide-react';
import { eventConfig } from '../config/eventConfig';
import { CornerFloralFlourish, GoldenDivider } from './FloralDecorations';

export default function HomeGallery() {
  const { title, teluguTitle, hideEmptySlots, photos } = eventConfig.gallery;

  const visiblePhotos = hideEmptySlots
    ? photos.filter((p) => Boolean(p.src && p.src.trim()))
    : photos;

  const populatedPhotos = visiblePhotos.filter((p) => Boolean(p.src && p.src.trim()));
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const touchStartX = useRef(null);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev + 1) % populatedPhotos.length);
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) => (prev - 1 + populatedPhotos.length) % populatedPhotos.length);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxIndex, populatedPhotos.length]);

  if (visiblePhotos.length === 0) return null;

  const openLightboxById = (photoId) => {
    const idx = populatedPhotos.findIndex((p) => p.id === photoId);
    if (idx !== -1) setLightboxIndex(idx);
  };

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null || populatedPhotos.length <= 1) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 45) {
      if (diff > 0) {
        setLightboxIndex((prev) => (prev + 1) % populatedPhotos.length);
      } else {
        setLightboxIndex((prev) => (prev - 1 + populatedPhotos.length) % populatedPhotos.length);
      }
    }
    touchStartX.current = null;
  };

  const activePhoto = lightboxIndex !== null ? populatedPhotos[lightboxIndex] : null;
  const masonryHeights = ['aspect-[4/5]', 'aspect-[4/3]', 'aspect-square', 'aspect-[4/5]', 'aspect-[4/3]', 'aspect-square'];

  return (
    <section
      id="home-gallery"
      className="silk-gallery-bg relative overflow-hidden px-4 py-16 sm:px-8 sm:py-20"
      aria-label="A Glimpse of Our New Home"
    >
      <div className="mx-auto max-w-5xl">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#064E3B]">
            Royal Exhibition of Our New Home
          </p>
          <h2 className="metallic-gold-text-dark font-royal mt-2 text-3xl font-bold sm:text-4xl">
            {title}
          </h2>
          <p className="font-telugu mt-1.5 text-lg font-bold text-[#183B75]">
            {teluguTitle}
          </p>
          <GoldenDivider className="my-5" />
        </div>

        {/* Masonry Exhibition Layout (2-col mobile, 3-col desktop) */}
        <div className="mt-8 columns-2 gap-3.5 space-y-3.5 sm:gap-6 sm:space-y-6 lg:columns-3">
          {visiblePhotos.map((photo, idx) => {
            const hasImage = Boolean(photo.src && photo.src.trim());
            const aspectClass = masonryHeights[idx % masonryHeights.length];
            const isEmeraldFrame = idx % 2 === 0;

            return (
              <motion.div
                key={photo.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55, delay: idx * 0.06 }}
                className="group relative break-inside-avoid overflow-hidden rounded-2xl border-2 border-[#D4AF37] bg-[#FFF8E7] p-1.5 shadow-[0_14px_34px_rgba(24,59,117,0.12)]"
              >
                <div
                  className="relative overflow-hidden rounded-xl border"
                  style={{ borderColor: isEmeraldFrame ? '#064E3B' : '#183B75' }}
                >
                  <CornerFloralFlourish position="top-left" className="absolute left-1 top-1 z-10 h-9 w-9 opacity-75" />
                  <CornerFloralFlourish position="bottom-right" className="absolute bottom-1 right-1 z-10 h-9 w-9 opacity-75" />

                  {hasImage ? (
                    <button
                      type="button"
                      onClick={() => openLightboxById(photo.id)}
                      className={`relative block w-full overflow-hidden text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#183B75] ${aspectClass}`}
                      aria-label={`View larger photo: ${photo.label}`}
                    >
                      <img
                        src={photo.src}
                        alt={photo.alt || photo.label}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#064E3B]/80 via-transparent to-transparent opacity-85 transition group-hover:opacity-95" />
                      <span className="absolute right-2.5 top-2.5 z-20 flex h-8 w-8 items-center justify-center rounded-full border border-[#D4AF37] bg-[#FFF8E7]/90 text-[#183B75] opacity-0 shadow transition group-hover:opacity-100">
                        <Expand className="h-4 w-4" />
                      </span>
                      <div className="absolute inset-x-0 bottom-0 z-20 p-3 sm:p-4">
                        <p className="font-display text-sm font-bold text-[#FFF8E7] sm:text-base">
                          {photo.label}
                        </p>
                        <p className="font-telugu text-[11px] text-[#F8E7A1] sm:text-xs">
                          {photo.teluguLabel}
                        </p>
                      </div>
                    </button>
                  ) : (
                    <div
                      className={`flex w-full flex-col items-center justify-center px-3 py-6 text-center sm:px-5 ${aspectClass}`}
                      style={{
                        background: isEmeraldFrame
                          ? 'linear-gradient(145deg, #FFF8E7 0%, #E7F5F0 100%)'
                          : 'linear-gradient(145deg, #FFF8E7 0%, #E9EFF9 100%)',
                      }}
                    >
                      <div
                        className="flex h-11 w-11 items-center justify-center rounded-full border border-dashed border-[#D4AF37] bg-[#FFF8E7] shadow-sm"
                        style={{ color: isEmeraldFrame ? '#064E3B' : '#183B75' }}
                      >
                        <ImageIcon className="h-5 w-5" />
                      </div>
                      <p className="font-display mt-3 text-sm font-bold leading-snug text-[#183B75] sm:text-base">
                        {photo.label}
                      </p>
                      <p className="font-telugu mt-0.5 text-[11px] text-[#064E3B] sm:text-xs">
                        {photo.teluguLabel}
                      </p>
                      <span className="mt-2.5 rounded-full border border-[#D4AF37]/70 bg-[#FFF8E7] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#801B40]">
                        Awaiting Photograph
                      </span>
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Full-Screen Royal Lightbox with Touch Swipe */}
        <AnimatePresence>
          {activePhoto && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center bg-[#09152B]/94 p-4 backdrop-blur-sm"
              role="dialog"
              aria-modal="true"
              aria-label={activePhoto.label}
              onClick={() => setLightboxIndex(null)}
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close photo lightbox"
                className="absolute right-4 top-4 rounded-full border border-[#D4AF37] bg-[#FFF8E7] p-2 text-[#183B75] shadow-lg transition hover:text-[#801B40]"
              >
                <X className="h-5 w-5" />
              </button>

              {populatedPhotos.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setLightboxIndex((prev) => (prev - 1 + populatedPhotos.length) % populatedPhotos.length);
                    }}
                    aria-label="Previous photo"
                    className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full border border-[#D4AF37] bg-[#FFF8E7]/92 p-2 text-[#183B75] shadow-lg transition hover:text-[#801B40] sm:left-6"
                  >
                    <ChevronLeft className="h-6 w-6" />
                  </button>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setLightboxIndex((prev) => (prev + 1) % populatedPhotos.length);
                    }}
                    aria-label="Next photo"
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full border border-[#D4AF37] bg-[#FFF8E7]/92 p-2 text-[#183B75] shadow-lg transition hover:text-[#801B40] sm:right-6"
                  >
                    <ChevronRight className="h-6 w-6" />
                  </button>
                </>
              )}

              <div
                className="max-h-[86vh] max-w-4xl overflow-hidden rounded-2xl border-2 border-[#D4AF37] bg-[#FFF8E7] p-2.5 shadow-2xl"
                onClick={(e) => e.stopPropagation()}
              >
                <img
                  src={activePhoto.src}
                  alt={activePhoto.alt || activePhoto.label}
                  className="max-h-[72vh] w-auto rounded-xl object-contain"
                />
                <div className="px-3 py-2 text-center">
                  <p className="font-display text-lg font-bold text-[#183B75]">{activePhoto.label}</p>
                  <p className="font-telugu text-xs text-[#064E3B]">{activePhoto.teluguLabel}</p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
