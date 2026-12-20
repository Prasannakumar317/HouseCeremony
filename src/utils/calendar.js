import { eventDetails } from '../config/eventDetails';

function pad(num) {
  return String(num).padStart(2, '0');
}

function escapeIcsText(text) {
  return String(text)
    .replace(/\\/g, '\\\\')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,')
    .replace(/\r?\n/g, '\\n');
}

/**
 * Generates and downloads an .ics calendar event using the configured
 * event date, optional Muhurtham time, family hosts, and complete venue details.
 */
export function downloadInvitationCalendar() {
  const { isoDate, muhurthamTime24h, muhurthamEndTime24h } = eventDetails.schedule;
  if (!isoDate) return;

  const compactDate = isoDate.replace(/-/g, '');
  const summary = escapeIcsText(
    `${eventDetails.event.title} — ${eventDetails.event.hostedBy}`
  );
  const location = escapeIcsText(eventDetails.venue.singleLineAddress);
  const description = escapeIcsText(
    [
      eventDetails.invitationMessages.english,
      '',
      ...(eventDetails.schedule.muhurthamTime
        ? [
            `Auspicious Muhurtam: ${eventDetails.schedule.muhurthamTime} IST (${eventDetails.schedule.muhurthamTeluguLabel} ${eventDetails.schedule.muhurthamTeluguTime})`,
            '',
          ]
        : []),
      'With Love & Regards:',
      ...eventDetails.family.members,
      '',
      `Venue:\n${eventDetails.venue.fullAddress}`,
      `Google Maps: ${eventDetails.venue.googleMapsUrl}`,
    ].join('\n')
  );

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
    `UID:griha-pravesham-${compactDate}@tatikonda-family`,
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
