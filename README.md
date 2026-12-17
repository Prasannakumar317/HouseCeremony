# Griha Pravesham — Digital Housewarming Invitation

A South Indian traditional, interactive digital housewarming invitation built for the **Tatikonda Family** (`Tatikonda Suresh`, `Tatikonda Vimala`, `Navaneeth`) using **React.js**, **Vite**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**.

## Features

- **Interactive Virtual Ribbon Cutting Entrance**: Carved wooden double doors, mango leaf toran, marigold & jasmine garlands, flickering brass diyas, threshold rangoli, interactive silk ribbon with animated golden scissors, petal & particle burst, and a **Skip Animation** accessibility button.
- **Traditional South Indian Aesthetic**: Royal Ivory (`#FFF8ED`), Antique Gold (`#C5A059`), Olive Green (`#78834E`), Traditional Maroon (`#8B2028`), Marigold Orange (`#F3A126`), and Wooden Brown (`#603D29`) paired with `Cormorant Garamond`, `Great Vibes`, `Poppins`, and `Noto Serif Telugu`.
- **Single-File Central Configuration**: Update event details, Muhurtham timings, ceremony timings, venue, gallery photos, and background music in [`src/config/eventConfig.js`](src/config/eventConfig.js).
- **Live Countdown (`Asia/Kolkata`)**: Updates every second toward `23rd Dec 2026`.
- **Add to Calendar (`.ics`)**: Generates a downloadable calendar file using the configured date, optional Muhurtham time, and venue.
- **11 Auspicious Ceremonies Timeline**: Custom traditional SVG illustrations for every ritual from Ganapathi Pooja through Ashirvachanam, with per-ritual timing hidden until confirmed.
- **Home Photo Gallery & Lightbox**: Responsive 2-column mobile / 3-column desktop grid with touch-swipe lightbox and clearly marked temporary placeholders until family photographs are added.
- **Traditional Background Music**: Floating play/pause and mute controls with session preference persistence and local instrumental audio (`public/audio/traditional-veena.wav`).
- **WhatsApp & Web Share Integration**: One-tap WhatsApp invitation message with auto-inserted URL, native Web Share API, and clipboard fallback.

## Project Structure

```text
public/
  audio/traditional-veena.wav      # Local instrumental music loop
  images/home/                     # Place real WebP/AVIF home photos here
  favicon.svg                      # Custom Kalash favicon
  og-preview.svg                   # Social / WhatsApp preview artwork
src/
  config/eventConfig.js            # Central event configuration
  utils/calendar.js                # .ics calendar event generator
  components/
    RibbonOpening.jsx
    FloralDecorations.jsx
    CeremonyIllustrations.jsx
    InvitationHero.jsx
    EventDetails.jsx
    CountdownTimer.jsx
    VenueLocation.jsx
    CeremonyTimeline.jsx
    CeremonyCard.jsx
    HomeGallery.jsx
    MusicPlayer.jsx
    FamilyWelcome.jsx
    ShareInvitation.jsx
    Footer.jsx
```

## Local Development

```bash
npm install
npm run dev
```

Open the local URL printed by Vite in your browser.

## Production Build

```bash
npm run build
npm run preview
```

## Customization Guide

Edit [`src/config/eventConfig.js`](src/config/eventConfig.js):

1. **Muhurtham Timing**: Set `schedule.muhurthamTime` (e.g. `'08:45 AM IST'`), `schedule.muhurthamTime24h` (`'08:45'`), and `schedule.muhurthamEndTime24h` (`'12:30'`). While empty, no invented clock time is displayed.
2. **Ceremony Timings**: Fill in `time` for any of the 11 entries in `ceremonies` once finalised. Timings stay hidden while empty.
3. **Home Photographs**: Save optimized `.webp` or `.avif` photos in `public/images/home/` and set each `src` (e.g. `'./images/home/front-elevation.webp'`). Set `gallery.hideEmptySlots: true` to hide unpopulated slots.
4. **Embedded Google Map**: Optionally paste a verified Google Maps embed URL into `venue.mapEmbedUrl`.
5. **Music**: Replace `public/audio/traditional-veena.wav` with another local Veena, Flute, or Nadaswaram track and update `music.src` if needed.

## Deployment (No Backend Required)

- **Vercel / Netlify**: Connect the repository, set build command to `npm run build` and output directory to `dist`.
- **GitHub Pages**: Build with `npm run build` (`base: './'` is already configured in `vite.config.js`) and publish the `dist/` folder.
