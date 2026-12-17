import { eventConfig } from '../config/eventConfig';

function pad(num) {
  return String(num).padStart(2, '0');
}

/**
 * Generates and downloads an .ics calendar event using the configured
 * event date, optional Muhurtham time, and venue details.
 */
export function downloadInvitationCalendar() {
  const { isoDate, muhurthamTime24h, muhurthamEndTime24h } = eventConfig.schedule;
  if (!isoDate) return;

  const compactDate = isoDate.replace(/-/g, '');
  const summary = `${eventConfig.event.title} — ${eventConfig.event.hostedBy}`;
  const location = eventConfig.venue.fullAddress;
  const description = `${eventConfig.invitationMessages.english}\\n\\nHosts: ${eventConfig.family.members.join(', ')}\\nLocation Map: ${eventConfig.venue.googleMapsUrl}`;

  let dateLines = [];
  if (muhurthamTime24h) {
    const [sh, sm] = muhurthamTime24h.split(':').map(Number);
    const startStamp = `${compactDate}T${pad(sh || 0)}${pad(sm || 0)}00`;
    let endStamp = '';
    if (muhurthamEndTime24h) {
      const [eh, em] = muhurthamEndTime24h.split(':').map(Number);
      endStamp = `${compactDate}T${pad(eh || 0)}${pad(em || 0)}00`;
    } else {
      const endHour = ((sh || 0) + 3) % 24;
      endStamp = `${compactDate}T${pad(endHour)}${pad(sm || 0)}00`;
    }
    dateLines = [
      `DTSTART;TZID=Asia/Kolkata:${startStamp}`,
      `DTEND;TZID=Asia/Kolkata:${endStamp}`,
    ];
  } else {
    const nextDay = new Date(`${isoDate}T00:00:00Z`);
    nextDay.setUTCDate(nextDay.getUTCDate() + 1);
    const nextCompact = nextDay.toISOString().slice(0, 10).replace(/-/g, '');
    dateLines = [
      `DTSTART;VALUE=DATE:${compactDate}`,
      `DTEND;VALUE=DATE:${nextCompact}`,
    ];
  }

  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Tatikonda Family//Griha Pravesham Invitation//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:griha-pravesham-${compactDate}@tatikondafamily`,
    `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, '').split('.')[0]}Z`,
    ...dateLines,
    `SUMMARY:${summary}`,
    `DESCRIPTION:${description}`,
    `LOCATION:${location}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Tatikonda-Griha-Pravesham-2026.ics';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
