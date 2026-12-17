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
import { eventConfig } from '../config/eventConfig';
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
      'With great joy, the Tatikonda Family cordially invites you and your family to our auspicious Griha Pravesham ceremony. Please join us and bless our new beginning.',
      '',
      'With love,',
      'Tatikonda Suresh, Tatikonda Vimala and Navaneeth.',
      '',
      `View our invitation: ${url}`,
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
      title: `${eventConfig.event.title} — ${eventConfig.event.hostedBy}`,
      text: `With great joy, the ${eventConfig.event.hostedBy} cordially invites you to our Griha Pravesham on ${eventConfig.schedule.displayDateFull}.`,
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

  const hasDate = Boolean(eventConfig.schedule.isoDate);
  const hasMapUrl = Boolean(eventConfig.venue.googleMapsUrl);

  return (
    <section
      id="share-invitation"
      className="silk-ivory-bg px-4 py-12 sm:px-8"
      aria-label="Share Invitation and Quick Actions"
    >
      <div className="mx-auto max-w-4xl rounded-3xl border-2 border-[#D4AF37] bg-[#FFF8E7]/95 px-5 py-9 text-center shadow-[0_16px_42px_rgba(81,43,129,0.12)] sm:px-10">
        <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#006D77]">
          Share Our Joy
        </p>
        <h2 className="metallic-gold-text-dark font-royal mt-1 text-2xl font-bold sm:text-3xl">
          Invite Loved Ones
        </h2>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={handleNativeShare}
            className="btn-royal-gold inline-flex items-center gap-2 rounded-full border border-[#FFF8E7] px-5 py-2.5 text-sm font-bold focus:outline-none focus-visible:ring-2 focus-visible:ring-[#801B40]"
          >
            <Share2 className="h-4 w-4 text-[#801B40]" />
            <span>Share Invitation</span>
          </button>

          <button
            type="button"
            onClick={handleWhatsAppShare}
            className="inline-flex items-center gap-2 rounded-full border border-[#064E3B] bg-[#064E3B] px-5 py-2.5 text-sm font-semibold text-[#FFF8E7] shadow-sm transition hover:bg-[#04382A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
          >
            <MessageCircle className="h-4 w-4 text-[#F8E7A1]" />
            <span>Share on WhatsApp</span>
          </button>

          <button
            type="button"
            onClick={() => copyLinkFallback(getInvitationUrl())}
            className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37] bg-[#F7D8E4]/65 px-5 py-2.5 text-sm font-semibold text-[#801B40] transition hover:bg-[#F7D8E4] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
          >
            {copiedLink ? (
              <>
                <Check className="h-4 w-4 text-[#064E3B]" />
                <span className="text-[#064E3B]">Link Copied!</span>
              </>
            ) : (
              <>
                <Link2 className="h-4 w-4 text-[#801B40]" />
                <span>Copy Invitation Link</span>
              </>
            )}
          </button>

          {hasDate && (
            <button
              type="button"
              onClick={downloadInvitationCalendar}
              className="inline-flex items-center gap-2 rounded-full border border-[#006D77] bg-[#FFF8E7] px-5 py-2.5 text-sm font-semibold text-[#006D77] transition hover:bg-[#006D77] hover:text-[#FFF8E7] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
            >
              <CalendarPlus className="h-4 w-4" />
              <span>Add to Calendar</span>
            </button>
          )}

          {hasMapUrl && (
            <a
              href={eventConfig.venue.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#183B75] bg-[#FFF8E7] px-5 py-2.5 text-sm font-semibold text-[#183B75] transition hover:bg-[#183B75] hover:text-[#FFF8E7] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
            >
              <Navigation className="h-4 w-4" />
              <span>Get Directions</span>
            </a>
          )}

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 rounded-full border border-[#512B81]/50 bg-[#E8DDF5]/60 px-4 py-2.5 text-sm font-semibold text-[#512B81] transition hover:bg-[#512B81] hover:text-[#FFF8E7] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
          >
            <ArrowUp className="h-4 w-4" />
            <span>Back to Top</span>
          </button>
        </div>

        {copiedLink && (
          <p className="mt-3 text-xs font-semibold text-[#064E3B]" role="status">
            Invitation link copied to clipboard.
          </p>
        )}
      </div>
    </section>
  );
}
