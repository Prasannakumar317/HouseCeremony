import React, { useState } from 'react';
import {
  Share2,
  MessageCircle,
  Link2,
  Check,
  CalendarPlus,
  Navigation,
  ArrowUp,
} from 'lucide-react';
import { eventDetails } from '../config/eventDetails';
import { downloadInvitationCalendar } from '../utils/calendar';

export default function ShareInvitation() {
  const [copiedLink, setCopiedLink] = useState(false);

  const getInvitationUrl = () => {
    if (typeof window !== 'undefined' && window.location?.href) {
      return window.location.href;
    }
    return '';
  };

  const buildWhatsAppMessage = () => {
    const url = getInvitationUrl();
    return [
      '🙏 శ్రీ గణేశాయ నమః 🙏',
      '',
      '🏡 GRIHA PRAVESHAM INVITATION 🏡',
      '',
      'With immense joy and happiness, we cordially invite you and your family to our auspicious Housewarming Ceremony.',
      '',
      'Your presence and blessings will make our new beginning even more special.',
      '',
      `📅 Date: ${eventDetails.schedule.displayDateFull}`,
      ...(eventDetails.schedule.muhurthamTime
        ? [
            `⏰ Auspicious Muhurtam: ${eventDetails.schedule.muhurthamTime}`,
            `${eventDetails.schedule.muhurthamTeluguLabel}: ${eventDetails.schedule.muhurthamTeluguTime}`,
          ]
        : []),
      '',
      '📍 Venue:',
      eventDetails.venue.fullAddress,
      '',
      `🗺️ Google Maps: ${eventDetails.venue.googleMapsUrl}`,
      '',
      'With Love & Regards,',
      '',
      ...eventDetails.family.members,
      '',
      'View our digital invitation:',
      url,
    ].join('\n');
  };

  const copyLinkFallback = async (url) => {
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      const input = document.createElement('input');
      input.value = url;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
    }
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2500);
  };

  const handleNativeShare = async () => {
    const url = getInvitationUrl();
    const shareData = {
      title: `${eventDetails.event.title} — ${eventDetails.event.hostedBy}`,
      text: `With immense joy, ${eventDetails.event.hostedBy} cordially invite you to our Griha Pravesham on ${eventDetails.schedule.displayDateFull} at ${eventDetails.venue.singleLineAddress}`,
      url,
    };

    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share(shareData);
        return;
      } catch (err) {
        if (err?.name === 'AbortError') return;
      }
    }
    await copyLinkFallback(url);
  };

  const handleWhatsAppShare = () => {
    const text = encodeURIComponent(buildWhatsAppMessage());
    window.open(`https://wa.me/?text=${text}`, '_blank', 'noopener,noreferrer');
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const hasDate = Boolean(eventDetails.schedule.isoDate);
  const hasMapUrl = Boolean(eventDetails.venue.googleMapsUrl);

  return (
    <section
      id="share-invitation"
      className="silk-ivory-bg px-4 py-12 sm:px-8 sm:py-16"
      aria-label="Share Invitation and Quick Actions"
    >
      <div className="mx-auto max-w-4xl rounded-3xl border-2 border-[#D4AF37] bg-[#FFF8E7]/95 px-5 py-9 text-center shadow-[0_16px_42px_rgba(81,43,129,0.12)] sm:px-10">
        <p className="font-ui text-xs font-semibold uppercase tracking-[0.26em] text-[#006D77]">
          Share Our Joy
        </p>
        <h2 className="metallic-gold-text-dark font-royal type-section mt-1 font-bold">
          Invite Loved Ones
        </h2>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={handleNativeShare}
            className="btn-royal-gold type-btn inline-flex items-center gap-2 rounded-full border border-[#FFF8E7] px-5 py-2.5 font-semibold focus:outline-none focus-visible:ring-2 focus-visible:ring-[#801B40]"
          >
            <Share2 className="h-4 w-4 text-[#801B40]" />
            <span>Share Invitation</span>
          </button>

          <button
            type="button"
            onClick={handleWhatsAppShare}
            className="type-btn inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/75 bg-[#064E3B] px-5 py-2.5 font-semibold text-[#FFF8E7] shadow-md transition hover:-translate-y-0.5 hover:bg-[#04382A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
          >
            <MessageCircle className="h-4 w-4 text-[#F8E7A1]" />
            <span>Share on WhatsApp</span>
          </button>

          <button
            type="button"
            onClick={() => copyLinkFallback(getInvitationUrl())}
            className="type-btn inline-flex items-center gap-2 rounded-full border border-[#D4AF37] bg-[#F7D8E4]/75 px-5 py-2.5 font-semibold text-[#801B40] shadow-sm transition hover:-translate-y-0.5 hover:bg-[#F7D8E4] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
          >
            {copiedLink ? (
              <>
                <Check className="h-4 w-4 text-[#064E3B]" />
                <span className="text-[#064E3B]">Link Copied!</span>
              </>
            ) : (
              <>
                <Link2 className="h-4 w-4 text-[#801B40]" />
                <span>Copy Link</span>
              </>
            )}
          </button>

          {hasDate && (
            <button
              type="button"
              onClick={downloadInvitationCalendar}
              className="type-btn inline-flex items-center gap-2 rounded-full border border-[#006D77] bg-[#FFF8E7] px-5 py-2.5 font-semibold text-[#006D77] shadow-sm transition hover:-translate-y-0.5 hover:bg-[#006D77] hover:text-[#FFF8E7] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
            >
              <CalendarPlus className="h-4 w-4" />
              <span>Add to Calendar</span>
            </button>
          )}

          {hasMapUrl && (
            <a
              href={eventDetails.venue.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="type-btn inline-flex items-center gap-2 rounded-full border border-[#183B75] bg-[#FFF8E7] px-5 py-2.5 font-semibold text-[#183B75] shadow-sm transition hover:-translate-y-0.5 hover:bg-[#183B75] hover:text-[#FFF8E7] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
            >
              <Navigation className="h-4 w-4" />
              <span>Get Directions</span>
            </a>
          )}

          <button
            type="button"
            onClick={scrollToTop}
            className="type-btn inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/80 bg-[#E8DDF5]/75 px-4 py-2.5 font-semibold text-[#512B81] shadow-sm transition hover:-translate-y-0.5 hover:bg-[#512B81] hover:text-[#FFF8E7] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
          >
            <ArrowUp className="h-4 w-4" />
            <span>Back to Top</span>
          </button>
        </div>

        {copiedLink && (
          <p className="font-ui mt-3 text-xs font-semibold text-[#064E3B]" role="status">
            Invitation link copied to clipboard.
          </p>
        )}
      </div>
    </section>
  );
}
