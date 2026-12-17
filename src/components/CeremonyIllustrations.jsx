import React from 'react';
import { LordGaneshaIllustration } from './FloralDecorations';

export function CeremonyIllustration({ ceremonyKey, className = 'w-24 h-24' }) {
  switch (ceremonyKey) {
    case 'ganapathi-pooja':
      return <LordGaneshaIllustration className={className} framed />;

    case 'punyahavachanam':
      return (
        <svg viewBox="0 0 130 130" fill="none" className={className} aria-hidden="true">
          <circle cx="65" cy="65" r="58" fill="#E6F5F5" stroke="#D4AF37" strokeWidth="2" />
          <circle cx="65" cy="65" r="52" stroke="#006D77" strokeWidth="1" strokeDasharray="3 3" />
          {/* Mango Leaves */}
          <path d="M65 21 C56 31, 47 40, 41 48 C51 48, 59 43, 65 34 C71 43, 79 48, 89 48 C83 40, 74 31, 65 21Z" fill="#064E3B" />
          <path d="M43 45 C34 45, 28 50, 27 56 C35 57, 44 54, 50 49" fill="#006D77" />
          <path d="M87 45 C96 45, 102 50, 103 56 C95 57, 86 54, 80 49" fill="#006D77" />
          {/* Coconut */}
          <circle cx="65" cy="51" r="11.5" fill="#6C4126" stroke="#D4AF37" strokeWidth="1.3" />
          {/* Brass & Ivory Kalash */}
          <path
            d="M47 59 H83 L80 67 C90 72, 93 84, 89 95 C86 104, 76 110, 65 110 C54 110, 44 104, 41 95 C37 84, 40 72, 50 67 Z"
            fill="#D4AF37"
            stroke="#006D77"
            strokeWidth="1.8"
          />
          <path d="M45 78 Q65 84 85 78" stroke="#FFF8E7" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="65" cy="91" r="4.5" fill="#801B40" />
          <circle cx="65" cy="91" r="1.8" fill="#F8E7A1" />
          {/* Floating Lotus Accents */}
          <path d="M22 98 C25 90, 32 90, 35 98 C30 102, 26 102, 22 98Z" fill="#F7D8E4" stroke="#C52C72" strokeWidth="1" />
          <path d="M95 98 C98 90, 105 90, 108 98 C104 102, 100 102, 95 98Z" fill="#F7D8E4" stroke="#C52C72" strokeWidth="1" />
        </svg>
      );

    case 'vastu-pooja':
      return (
        <svg viewBox="0 0 130 130" fill="none" className={className} aria-hidden="true">
          <circle cx="65" cy="65" r="58" fill="#E9F6F0" stroke="#D4AF37" strokeWidth="2" />
          <circle cx="65" cy="65" r="48" stroke="#064E3B" strokeWidth="1" strokeDasharray="4 3" opacity="0.6" />
          {/* Traditional Home */}
          <rect x="30" y="54" width="70" height="48" rx="4" fill="#FFF8E7" stroke="#D4AF37" strokeWidth="1.8" />
          <path d="M22 57 L65 25 L108 57 Z" fill="#064E3B" stroke="#D4AF37" strokeWidth="1.8" />
          <circle cx="65" cy="21" r="4" fill="#E88C24" stroke="#F8E7A1" strokeWidth="1" />
          <path d="M32 58 Q48 65 65 58 Q82 65 98 58" stroke="#E88C24" strokeWidth="2.6" fill="none" />
          <rect x="53" y="69" width="24" height="33" rx="2.5" fill="#6C4126" stroke="#D4AF37" strokeWidth="1.4" />
          <line x1="65" y1="69" x2="65" y2="102" stroke="#F8E7A1" strokeWidth="1.1" />
          <rect x="36" y="71" width="11" height="13" rx="2" fill="#F8E7A1" stroke="#064E3B" strokeWidth="1.2" />
          <rect x="83" y="71" width="11" height="13" rx="2" fill="#F8E7A1" stroke="#064E3B" strokeWidth="1.2" />
          <circle cx="47" cy="102" r="3.2" fill="#E88C24" />
          <circle cx="83" cy="102" r="3.2" fill="#E88C24" />
        </svg>
      );

    case 'navagraha-pooja':
      return (
        <svg viewBox="0 0 130 130" fill="none" className={className} aria-hidden="true">
          <circle cx="65" cy="65" r="58" fill="#EAE5F7" stroke="#D4AF37" strokeWidth="2" />
          <circle cx="65" cy="65" r="40" stroke="#183B75" strokeWidth="1.5" strokeDasharray="4 3" />
          <circle cx="65" cy="65" r="24" stroke="#D4AF37" strokeWidth="1" />
          <circle cx="65" cy="65" r="11" fill="#E88C24" stroke="#183B75" strokeWidth="1.6" />
          <circle cx="65" cy="65" r="4.5" fill="#FFF8E7" />
          {[
            { cx: 65, cy: 27, c: '#FFF8E7' },
            { cx: 92, cy: 38, c: '#801B40' },
            { cx: 103, cy: 65, c: '#064E3B' },
            { cx: 92, cy: 92, c: '#D4AF37' },
            { cx: 65, cy: 103, c: '#183B75' },
            { cx: 38, cy: 92, c: '#512B81' },
            { cx: 27, cy: 65, c: '#C52C72' },
            { cx: 38, cy: 38, c: '#006D77' },
          ].map((orb, i) => (
            <g key={i}>
              <line x1="65" y1="65" x2={orb.cx} y2={orb.cy} stroke="#D4AF37" strokeWidth="1" opacity="0.7" />
              <circle cx={orb.cx} cy={orb.cy} r="7" fill={orb.c} stroke="#F8E7A1" strokeWidth="1.4" />
            </g>
          ))}
        </svg>
      );

    case 'griha-pravesham':
      return (
        <svg viewBox="0 0 130 130" fill="none" className={className} aria-hidden="true">
          <circle cx="65" cy="65" r="58" fill="#F6E9F5" stroke="#D4AF37" strokeWidth="2" />
          <path d="M32 102 V42 Q65 18 98 42 V102 Z" fill="#FFF8E7" stroke="#512B81" strokeWidth="2.4" />
          <path d="M35 44 L52 49 L52 96 L35 99 Z" fill="#6C4126" stroke="#D4AF37" strokeWidth="1.3" />
          <path d="M95 44 L78 49 L78 96 L95 99 Z" fill="#6C4126" stroke="#D4AF37" strokeWidth="1.3" />
          <path d="M34 40 Q65 52 96 40" stroke="#064E3B" strokeWidth="3" fill="none" />
          <circle cx="52" cy="44" r="3.2" fill="#C52C72" />
          <circle cx="65" cy="46" r="3.6" fill="#E88C24" />
          <circle cx="78" cy="44" r="3.2" fill="#C52C72" />
          <ellipse cx="65" cy="88" rx="7" ry="8" fill="#D4AF37" stroke="#801B40" strokeWidth="1.4" />
          <circle cx="65" cy="79" r="4" fill="#064E3B" />
          <ellipse cx="65" cy="107" rx="25" ry="6.5" fill="#C52C72" fillOpacity="0.25" stroke="#E88C24" strokeWidth="1.5" />
        </svg>
      );

    case 'gopuja':
      return (
        <svg viewBox="0 0 130 130" fill="none" className={className} aria-hidden="true">
          <circle cx="65" cy="65" r="58" fill="#FFF4E2" stroke="#064E3B" strokeWidth="2" />
          <path
            d="M32 74 C32 58, 47 51, 70 53 C81 54, 88 46, 94 44 C99 42, 105 46, 103 52 C101 56, 96 60, 92 62 L90 92 L82 92 L82 75 L52 75 L52 92 L44 92 L44 74 L37 90 L31 87 Z"
            fill="#FFF8E7"
            stroke="#6C4126"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path d="M90 44 C88 36, 92 32, 95 35" stroke="#D4AF37" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="96" cy="48" r="1.5" fill="#2F1B25" />
          <path d="M79 56 Q84 68 91 61" stroke="#E88C24" strokeWidth="4" strokeLinecap="round" fill="none" />
          <circle cx="84" cy="64" r="2.6" fill="#C52C72" />
          <path
            d="M54 84 C54 77, 63 75, 72 76 C77 76, 80 71, 84 71 C86 71, 88 75, 86 78 L84 96 L79 96 L79 87 L64 87 L64 96 L59 96 Z"
            fill="#FFE2BE"
            stroke="#6C4126"
            strokeWidth="1.5"
          />
          <path d="M24 98 H106" stroke="#064E3B" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );

    case 'paalu-ponginchadam':
      return (
        <svg viewBox="0 0 130 130" fill="none" className={className} aria-hidden="true">
          <circle cx="65" cy="65" r="58" fill="#FFF2E4" stroke="#C98E7D" strokeWidth="2" />
          <path d="M40 102 H90" stroke="#8D3B1E" strokeWidth="4" strokeLinecap="round" />
          <path d="M53 100 C56 90, 62 90, 65 100 C68 89, 74 90, 77 100" fill="#E88C24" />
          <path
            d="M44 50 H86 L82 57 C93 64, 93 84, 82 92 C75 96, 55 96, 48 92 C37 84, 37 64, 48 57 Z"
            fill="#D4AF37"
            stroke="#8D3B1E"
            strokeWidth="1.8"
          />
          <path d="M43 70 Q65 76 87 70" stroke="#801B40" strokeWidth="2.4" fill="none" />
          <path
            d="M44 50 C44 39, 55 37, 65 39 C75 37, 86 39, 86 50 C91 56, 89 66, 84 68 C81 64, 79 56, 74 59 C70 64, 64 55, 59 60 C54 64, 49 57, 46 66 C41 64, 40 56, 44 50 Z"
            fill="#FFFFFF"
            stroke="#E5D1B3"
            strokeWidth="1.3"
          />
          <circle cx="57" cy="31" r="2.6" fill="#FFF8E7" stroke="#D4AF37" strokeWidth="1" />
          <circle cx="72" cy="27" r="2.2" fill="#FFF8E7" stroke="#D4AF37" strokeWidth="1" />
        </svg>
      );

    case 'satyanarayana-vratham':
      return (
        <svg viewBox="0 0 130 130" fill="none" className={className} aria-hidden="true">
          <circle cx="65" cy="65" r="58" fill="#FCEBF1" stroke="#D4AF37" strokeWidth="2" />
          <path d="M30 96 V48 Q65 21 100 48 V96" stroke="#801B40" strokeWidth="2.6" fill="#FFF8E7" />
          <path d="M38 50 Q65 34 92 50" stroke="#064E3B" strokeWidth="2.6" fill="none" />
          <circle cx="65" cy="56" r="12" fill="#F8E7A1" fillOpacity="0.55" stroke="#D4AF37" strokeWidth="1.6" />
          <path d="M65 46 L68 53 L75 54 L70 59 L71 66 L65 62 L59 66 L60 59 L55 54 L62 53 Z" fill="#C52C72" />
          <rect x="26" y="91" width="78" height="11" rx="2.5" fill="#D4AF37" stroke="#801B40" strokeWidth="1.5" />
          <circle cx="40" cy="82" r="4.5" fill="#E88C24" />
          <circle cx="90" cy="82" r="4.5" fill="#E88C24" />
          <ellipse cx="65" cy="85" rx="14" ry="5.5" fill="#064E3B" />
          <circle cx="65" cy="82" r="3.5" fill="#F7D8E4" />
        </svg>
      );

    case 'homam':
      return (
        <svg viewBox="0 0 130 130" fill="none" className={className} aria-hidden="true">
          <circle cx="65" cy="65" r="58" fill="#FCEBE3" stroke="#801B40" strokeWidth="2" />
          <path d="M65 22 C79 40, 83 56, 65 72 C47 56, 51 40, 65 22 Z" fill="#E88C24" />
          <path d="M65 35 C72 47, 74 58, 65 69 C56 58, 58 47, 65 35 Z" fill="#FFF8E7" />
          <path d="M49 63 C44 52, 47 43, 53 38 C53 49, 56 57, 56 65" fill="#801B40" opacity="0.8" />
          <path d="M81 63 C86 52, 83 43, 77 38 C77 49, 74 57, 74 65" fill="#801B40" opacity="0.8" />
          <polygon points="30,72 100,72 91,83 39,83" fill="#D4AF37" stroke="#6C4126" strokeWidth="1.5" />
          <polygon points="39,83 91,83 82,94 48,94" fill="#801B40" stroke="#6C4126" strokeWidth="1.5" />
          <polygon points="48,94 82,94 75,104 55,104" fill="#6C4126" stroke="#D4AF37" strokeWidth="1.3" />
        </svg>
      );

    case 'poornahuthi':
      return (
        <svg viewBox="0 0 130 130" fill="none" className={className} aria-hidden="true">
          <circle cx="65" cy="65" r="58" fill="#F4ECFA" stroke="#D4AF37" strokeWidth="2" />
          <path d="M65 30 C78 45, 81 62, 65 74 C49 62, 52 45, 65 30 Z" fill="#E88C24" />
          <path d="M65 42 C71 52, 72 62, 65 70 C58 62, 59 52, 65 42 Z" fill="#FFF8E7" />
          <path d="M27 33 L58 51" stroke="#6C4126" strokeWidth="3.2" strokeLinecap="round" />
          <ellipse cx="63" cy="54" rx="9" ry="5.5" fill="#C52C72" stroke="#F8E7A1" strokeWidth="1.3" />
          <circle cx="63" cy="51" r="4.2" fill="#6C4126" />
          <polygon points="34,74 96,74 85,92 45,92" fill="#512B81" stroke="#D4AF37" strokeWidth="1.6" />
          <rect x="47" y="92" width="36" height="11" rx="2" fill="#D4AF37" stroke="#512B81" strokeWidth="1.3" />
          <circle cx="48" cy="29" r="2.2" fill="#E88C24" />
          <circle cx="84" cy="33" r="2.4" fill="#F8E7A1" />
        </svg>
      );

    case 'ashirvachanam':
    default:
      return (
        <svg viewBox="0 0 130 130" fill="none" className={className} aria-hidden="true">
          <circle cx="65" cy="65" r="58" fill="#FCEFF4" stroke="#C98E7D" strokeWidth="2" />
          <circle cx="65" cy="49" r="24" fill="#E88C24" fillOpacity="0.16" />
          <path d="M36 50 C43 41, 56 41, 61 50 L56 65 C49 67, 41 63, 36 50 Z" fill="#FFE2BE" stroke="#C98E7D" strokeWidth="1.7" />
          <path d="M94 50 C87 41, 74 41, 69 50 L74 65 C81 67, 89 63, 94 50 Z" fill="#FFE2BE" stroke="#C98E7D" strokeWidth="1.7" />
          <circle cx="58" cy="74" r="2.6" fill="#E88C24" />
          <circle cx="65" cy="69" r="3" fill="#C52C72" />
          <circle cx="72" cy="74" r="2.6" fill="#E88C24" />
          <circle cx="61" cy="83" r="2.2" fill="#D4AF37" />
          <circle cx="69" cy="83" r="2.2" fill="#064E3B" />
          <path d="M43 97 Q65 86 87 97 Q65 106 43 97 Z" fill="#064E3B" stroke="#D4AF37" strokeWidth="1.4" />
          <circle cx="65" cy="94" r="4" fill="#F7D8E4" />
        </svg>
      );
  }
}
