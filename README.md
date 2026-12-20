# Griha Pravesham — Digital Housewarming Invitation

A Royal South Indian traditional, interactive digital housewarming invitation built for the **Tatikonda Family** (`Tatikonda Suresh`, `Tatikonda Vimala`, `Tatikonda Navaneeth`, `Muthyala Amaranth`, `Muthyala Mounika`) using **React.js**, **Vite**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**.

## Features

- **Interactive Grand Ribbon Cutting Entrance**: Carved wooden double doors, golden architectural arch, maroon velvet curtains, emerald silk backdrop, hanging temple bells, mango leaf toran, marigold/jasmine/rose garlands, symmetrical peacocks, flickering brass diyas, multicoloured rangoli, animated golden scissors, red silk ribbon, petal shower, and a **Skip** button.
- **Royal South Indian Luxury Heritage Theme**: Emerald Green (`#064E3B`), Peacock Teal (`#006D77`), Royal Sapphire (`#183B75`), Royal Purple (`#512B81`), Deep Wine Maroon (`#801B40`), Rani Pink (`#C52C72`), Royal Saffron (`#E88C24`), Champagne Gold (`#D4AF37`), Rose Gold (`#C98E7D`), Pastel Lavender (`#E8DDF5`), Lotus Pink (`#F7D8E4`), and Pearl Ivory (`#FFF8E7`).
- **Luxury Typography System**: `Cinzel Decorative`, `Great Vibes`, `Cormorant Garamond`, `Playfair Display`, `Lora`, `Noto Serif Telugu`, and `Poppins` with responsive `clamp()` sizing via CSS variables.
- **Central Configuration**: Update family names, event date, Muhurtham timings, ceremony timings, venue address, and background music in [`src/config/eventDetails.js`](src/config/eventDetails.js) (`eventConfig.js` re-exports it for compatibility).
- **Live Countdown (`Asia/Kolkata`)**: Smoothly animated `Playfair Display` numbers counting down to `23rd December 2026, 10:00 AM IST` (`Auspicious Muhurtam`).
- **Add to Calendar (`.ics`)**: Downloadable calendar event including all hosts, date, optional Muhurtham timing, complete Gangasthan Phase 2 address, and encoded Google Maps search link.
- **11 Auspicious Ceremonies Timeline**: Arch-shaped heritage cards with custom SVG illustrations for every ritual from Ganapathi Pooja through Ashirvachanam.
- **Venue & Location**: Formatted `Gangasthan Phase 2, Near Uttara Tirupati, Beside Prashanth Meadows, Nizamabad, Telangana – 503003.` with direct Google Maps pin (`https://maps.app.goo.gl/Fy25QxJyLvwcjjX36?g_st=aw`) and one-tap `Copy Address`.
- **Traditional Background Music**: Floating golden-bordered play/pause and mute controls with session preference persistence and local instrumental audio (`public/audio/background-music.mp3`).
- **WhatsApp & Web Share Integration**: One-tap WhatsApp invitation message with exact family list, venue, date, and auto-inserted URL.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Deployment

Configured for Vercel (`vercel.json` builds with `node ./node_modules/vite/bin/vite.js build` and outputs to `dist/`) and works on Netlify / GitHub Pages (`base: './'`).
