import React, { useMemo } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * Intricate Rotating Golden Mandala Backdrop
 */
export function GoldenMandala({ className = 'w-64 h-64', opacity = 0.22, spin = true }) {
  const rings = [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330];
  return (
    <svg
      viewBox="0 0 240 240"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${spin ? 'animate-mandala-slow' : ''} ${className}`}
      style={{ opacity }}
      aria-hidden="true"
    >
      <circle cx="120" cy="120" r="112" stroke="#D4AF37" strokeWidth="1.2" strokeDasharray="4 4" />
      <circle cx="120" cy="120" r="98" stroke="#F8E7A1" strokeWidth="1" />
      <circle cx="120" cy="120" r="76" stroke="#D4AF37" strokeWidth="1.4" />
      <circle cx="120" cy="120" r="48" stroke="#F8E7A1" strokeWidth="1" strokeDasharray="3 3" />
      {rings.map((deg) => (
        <g key={deg} transform={`rotate(${deg} 120 120)`}>
          <path
            d="M120 22 C128 38, 128 56, 120 72 C112 56, 112 38, 120 22 Z"
            stroke="#D4AF37"
            strokeWidth="1.1"
            fill="#F8E7A1"
            fillOpacity="0.08"
          />
          <path
            d="M120 74 C126 88, 126 102, 120 112 C114 102, 114 88, 120 74 Z"
            stroke="#F8E7A1"
            strokeWidth="0.9"
          />
          <circle cx="120" cy="14" r="2.5" fill="#F8E7A1" />
        </g>
      ))}
      <circle cx="120" cy="120" r="14" stroke="#D4AF37" strokeWidth="1.6" fill="#D4AF37" fillOpacity="0.18" />
    </svg>
  );
}

/**
 * Miniature-Style Ornate Lord Ganesha Inside Decorative Gold Frame
 */
export function LordGaneshaIllustration({ className = 'w-28 h-28', framed = true }) {
  return (
    <svg
      viewBox="0 0 180 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Lord Ganesha in royal golden frame"
    >
      <defs>
        <linearGradient id="royalGoldMeta" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#A67C24" />
          <stop offset="35%" stopColor="#F8E7A1" />
          <stop offset="68%" stopColor="#D4AF37" />
          <stop offset="100%" stopColor="#B8860B" />
        </linearGradient>
        <radialGradient id="saffronAura" cx="50%" cy="48%" r="48%">
          <stop offset="0%" stopColor="#F8E7A1" stopOpacity="0.45" />
          <stop offset="60%" stopColor="#E88C24" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#512B81" stopOpacity="0" />
        </radialGradient>
      </defs>

      {framed && (
        <>
          <circle cx="90" cy="90" r="82" fill="url(#saffronAura)" />
          <circle cx="90" cy="90" r="76" stroke="url(#royalGoldMeta)" strokeWidth="2.5" />
          <circle cx="90" cy="90" r="69" stroke="#F8E7A1" strokeWidth="1" strokeDasharray="3 4" />
          <circle cx="90" cy="14" r="4" fill="#C52C72" stroke="#F8E7A1" strokeWidth="1.2" />
          <circle cx="90" cy="166" r="4" fill="#C52C72" stroke="#F8E7A1" strokeWidth="1.2" />
          <circle cx="14" cy="90" r="4" fill="#C52C72" stroke="#F8E7A1" strokeWidth="1.2" />
          <circle cx="166" cy="90" r="4" fill="#C52C72" stroke="#F8E7A1" strokeWidth="1.2" />
        </>
      )}

      {/* Sacred Prabhavali Arch */}
      <path
        d="M44 128 C32 104, 34 64, 54 42 C65 30, 77 25, 90 25 C103 25, 115 30, 126 42 C146 64, 148 104, 136 128"
        stroke="url(#royalGoldMeta)"
        strokeWidth="2.6"
        strokeLinecap="round"
      />

      {/* Crown (Kireetam) */}
      <path d="M74 52 L80 34 L90 27 L100 34 L106 52 Z" fill="url(#royalGoldMeta)" stroke="#801B40" strokeWidth="1.3" />
      <path d="M71 53 H109" stroke="#801B40" strokeWidth="3.2" strokeLinecap="round" />
      <circle cx="90" cy="39" r="2.6" fill="#C52C72" />

      {/* Ears */}
      <path d="M64 62 C48 56, 40 70, 45 84 C49 94, 58 97, 66 91" fill="#FFE6C4" stroke="url(#royalGoldMeta)" strokeWidth="2.2" />
      <path d="M116 62 C132 56, 140 70, 135 84 C131 94, 122 97, 114 91" fill="#FFE6C4" stroke="url(#royalGoldMeta)" strokeWidth="2.2" />

      {/* Head & Sacred Tilak */}
      <ellipse cx="90" cy="73" rx="23" ry="21" fill="#FFE6C4" stroke="url(#royalGoldMeta)" strokeWidth="2.2" />
      <path d="M83 60 C87 63, 93 63, 97 60" stroke="#801B40" strokeWidth="2" strokeLinecap="round" />
      <circle cx="90" cy="66" r="2.3" fill="#C52C72" />
      <path d="M77 71 C79 69, 83 69, 85 71" stroke="#4F2C18" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M95 71 C97 69, 101 69, 103 71" stroke="#4F2C18" strokeWidth="1.8" strokeLinecap="round" />

      {/* Silk Dhoti & Body */}
      <path d="M64 95 C57 107, 58 126, 69 135 C80 142, 100 142, 111 135 C122 126, 123 107, 116 95 Z" fill="#FFE6C4" stroke="url(#royalGoldMeta)" strokeWidth="2.2" />
      <path d="M66 116 C78 125, 102 125, 114 116 L109 135 C98 142, 82 142, 71 135 Z" fill="#801B40" />
      <path d="M74 96 C84 109, 96 118, 110 122" stroke="#E88C24" strokeWidth="2.4" strokeLinecap="round" />

      {/* Trunk */}
      <path d="M87 76 C87 89, 88 103, 96 106 C103 108, 106 102, 102 97" stroke="url(#royalGoldMeta)" strokeWidth="7" strokeLinecap="round" />
      <path d="M87 76 C87 89, 88 103, 96 106 C103 108, 106 102, 102 97" stroke="#FFE6C4" strokeWidth="3.8" strokeLinecap="round" />

      {/* Tusks & Modak */}
      <path d="M78 84 C75 88, 74 91, 77 93" stroke="#FFF8E7" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M102 84 C104 86, 105 88, 104 90" stroke="#FFF8E7" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="57" cy="116" r="5" fill="#E88C24" stroke="#F8E7A1" strokeWidth="1" />

      {/* Pink & Gold Lotus Pedestal */}
      <path d="M48 142 C64 133, 116 133, 132 142 C116 151, 64 151, 48 142 Z" fill="url(#royalGoldMeta)" />
      <path d="M58 142 C64 133, 72 133, 78 142" fill="#C52C72" />
      <path d="M78 142 C85 131, 95 131, 102 142" fill="#F7D8E4" />
      <path d="M102 142 C108 133, 116 133, 122 142" fill="#C52C72" />
    </svg>
  );
}

/**
 * Symmetrical Royal Peacock Illustration
 */
export function PeacockIllustration({ side = 'left', className = 'w-28 h-24' }) {
  return (
    <svg
      viewBox="0 0 140 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${side === 'right' ? 'scale-x-[-1]' : ''} ${className}`}
      aria-hidden="true"
    >
      {/* Plume Fan */}
      <path d="M48 76 C18 66, 12 36, 36 22 C54 32, 62 56, 56 76 Z" fill="#064E3B" stroke="#D4AF37" strokeWidth="1.5" />
      <path d="M54 74 C28 52, 32 20, 60 14 C72 30, 70 56, 62 74 Z" fill="#006D77" stroke="#D4AF37" strokeWidth="1.4" />
      <path d="M62 74 C48 44, 62 18, 86 22 C88 42, 78 62, 68 74 Z" fill="#183B75" stroke="#D4AF37" strokeWidth="1.3" />

      {/* Feather Eyes */}
      {[
        { cx: 36, cy: 36 },
        { cx: 56, cy: 26 },
        { cx: 76, cy: 34 },
        { cx: 28, cy: 54 },
      ].map((eye, idx) => (
        <g key={idx}>
          <ellipse cx={eye.cx} cy={eye.cy} rx="6.5" ry="8" fill="#D4AF37" />
          <ellipse cx={eye.cx} cy={eye.cy} rx="4" ry="5" fill="#183B75" />
          <circle cx={eye.cx} cy={eye.cy} r="2" fill="#F8E7A1" />
        </g>
      ))}

      {/* Peacock Body & Neck */}
      <path
        d="M54 88 C52 72, 68 62, 84 66 C94 56, 94 42, 90 34 C88 28, 96 24, 102 28 C108 32, 106 42, 102 48 C98 58, 104 72, 94 84 C84 95, 62 96, 54 88 Z"
        fill="#006D77"
        stroke="#F8E7A1"
        strokeWidth="1.6"
      />
      {/* Beak & Crest */}
      <path d="M105 32 L114 34 L105 37 Z" fill="#E88C24" />
      <line x1="94" y1="26" x2="90" y2="18" stroke="#D4AF37" strokeWidth="1.2" />
      <line x1="97" y1="26" x2="97" y2="17" stroke="#D4AF37" strokeWidth="1.2" />
      <circle cx="90" cy="17" r="1.8" fill="#F8E7A1" />
      <circle cx="97" cy="16" r="1.8" fill="#F8E7A1" />
      <circle cx="100" cy="32" r="1.5" fill="#FFF8E7" />
    </svg>
  );
}

/**
 * Peacock Feather Accent
 */
export function PeacockFeather({ className = 'w-12 h-24' }) {
  return (
    <svg viewBox="0 0 60 120" fill="none" className={className} aria-hidden="true">
      <path d="M30 114 Q28 64 30 14" stroke="#D4AF37" strokeWidth="1.8" />
      <path d="M30 14 C12 24, 10 58, 30 74 C50 58, 48 24, 30 14 Z" fill="#064E3B" fillOpacity="0.85" stroke="#D4AF37" strokeWidth="1" />
      <ellipse cx="30" cy="38" rx="11" ry="15" fill="#006D77" />
      <ellipse cx="30" cy="38" rx="7.5" ry="10" fill="#D4AF37" />
      <ellipse cx="30" cy="39" rx="4.5" ry="6" fill="#183B75" />
    </svg>
  );
}

/**
 * Hanging Golden Temple Bell
 */
export function TempleBell({ className = 'w-10 h-20', delayed = false }) {
  return (
    <svg
      viewBox="0 0 48 96"
      fill="none"
      className={`${delayed ? 'animate-sway-delayed' : 'animate-bell-swing'} ${className}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="bellGold" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#A67C24" />
          <stop offset="45%" stopColor="#F8E7A1" />
          <stop offset="100%" stopColor="#B8860B" />
        </linearGradient>
      </defs>
      <line x1="24" y1="0" x2="24" y2="34" stroke="#D4AF37" strokeWidth="2.2" />
      <circle cx="24" cy="36" r="4" fill="url(#bellGold)" />
      <path
        d="M16 42 C16 36, 32 36, 32 42 L38 72 L10 72 Z"
        fill="url(#bellGold)"
        stroke="#801B40"
        strokeWidth="1.2"
      />
      <ellipse cx="24" cy="72" rx="15" ry="4" fill="#A67C24" />
      <circle cx="24" cy="78" r="3.5" fill="#F8E7A1" stroke="#801B40" strokeWidth="1" />
    </svg>
  );
}

/**
 * Mango Leaf, Marigold, Jasmine & Rose Toran
 */
export function MangoLeafToran({ className = 'w-full h-20' }) {
  const leafPositions = [36, 84, 132, 180, 228, 276, 324, 372, 420, 468, 516, 564, 612, 660, 708, 756];
  return (
    <svg
      viewBox="0 0 800 104"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path d="M0 10 Q 200 34, 400 14 Q 600 34, 800 10" stroke="#D4AF37" strokeWidth="3.2" fill="none" />
      <path d="M0 14 Q 200 38, 400 18 Q 600 38, 800 14" stroke="#C52C72" strokeWidth="1.6" strokeDasharray="6 6" fill="none" />

      {leafPositions.map((x, idx) => {
        const yOffset = Math.sin((x / 800) * Math.PI * 2) * 7 + 16;
        const tilt = idx % 2 === 0 ? -4 : 4;
        return (
          <g key={x} transform={`translate(${x}, ${yOffset}) rotate(${tilt})`}>
            <path
              d="M0 0 C -11 16, -10 42, 0 58 C 10 42, 11 16, 0 0 Z"
              fill={idx % 2 === 0 ? '#064E3B' : '#11684E'}
              stroke="#D4AF37"
              strokeWidth="0.9"
            />
            <path d="M0 5 L 0 50" stroke="#F8E7A1" strokeWidth="0.9" opacity="0.7" />
            {idx % 3 === 0 ? (
              <g transform="translate(24, 6)">
                <circle cx="0" cy="0" r="10.5" fill="#E88C24" />
                <circle cx="0" cy="0" r="6.5" fill="#F8E7A1" />
                <circle cx="0" cy="0" r="3" fill="#801B40" />
              </g>
            ) : idx % 3 === 1 ? (
              <g transform="translate(24, 6)">
                <circle cx="0" cy="0" r="9.5" fill="#C52C72" />
                <circle cx="0" cy="0" r="5.5" fill="#F7D8E4" />
                <circle cx="0" cy="0" r="2.5" fill="#D4AF37" />
              </g>
            ) : (
              <g transform="translate(24, 6)">
                <circle cx="0" cy="0" r="8" fill="#FFF8E7" stroke="#D4AF37" strokeWidth="1" />
                <circle cx="0" cy="0" r="3" fill="#E88C24" />
              </g>
            )}
          </g>
        );
      })}
    </svg>
  );
}

/**
 * Colourful Hanging Marigold, Jasmine & Rose Garland
 */
export function RoyalGarland({ className = 'w-12 h-52', side = 'left' }) {
  const beads = [18, 42, 66, 90, 114, 138, 162];
  return (
    <svg
      viewBox="0 0 48 205"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${className} ${side === 'left' ? 'animate-sway-slow' : 'animate-sway-delayed'}`}
      aria-hidden="true"
    >
      <line x1="24" y1="0" x2="24" y2="188" stroke="#D4AF37" strokeWidth="1.8" />
      {beads.map((y, idx) =>
        idx % 3 === 0 ? (
          <g key={y} transform={`translate(24, ${y})`}>
            <circle cx="0" cy="0" r="10.5" fill="#E88C24" />
            <circle cx="0" cy="0" r="6" fill="#F8E7A1" />
            <circle cx="0" cy="0" r="2.5" fill="#801B40" />
          </g>
        ) : idx % 3 === 1 ? (
          <g key={y} transform={`translate(24, ${y})`}>
            <circle cx="0" cy="0" r="9.5" fill="#C52C72" />
            <circle cx="0" cy="0" r="5" fill="#F7D8E4" />
            <circle cx="0" cy="0" r="2" fill="#FFF8E7" />
          </g>
        ) : (
          <g key={y} transform={`translate(24, ${y})`}>
            <circle cx="0" cy="0" r="7.5" fill="#FFF8E7" stroke="#D4AF37" strokeWidth="1.2" />
            <circle cx="0" cy="0" r="2.5" fill="#064E3B" />
          </g>
        )
      )}
      <path d="M15 176 L33 176 L29 192 L19 192 Z" fill="#801B40" stroke="#F8E7A1" strokeWidth="1.2" />
      <circle cx="24" cy="197" r="3.8" fill="#D4AF37" />
    </svg>
  );
}

/**
 * Traditional Standing Brass Oil Lamp with Flickering Flame
 */
export function BrassDiya({ className = 'w-16 h-28' }) {
  return (
    <svg viewBox="0 0 80 132" fill="none" className={className} aria-hidden="true">
      <defs>
        <radialGradient id="diyaGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#F8E7A1" stopOpacity="0.75" />
          <stop offset="55%" stopColor="#E88C24" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#E88C24" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="brassMetal" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#A67C24" />
          <stop offset="48%" stopColor="#F8E7A1" />
          <stop offset="100%" stopColor="#B8860B" />
        </linearGradient>
      </defs>
      <circle cx="40" cy="24" r="23" fill="url(#diyaGlow)" />
      <g className="animate-diya-flame" style={{ transformOrigin: '40px 36px' }}>
        <path d="M40 7 C48 20, 49 31, 40 36 C31 31, 32 20, 40 7 Z" fill="#E88C24" />
        <path d="M40 15 C44 23, 44 31, 40 34 C36 31, 36 23, 40 15 Z" fill="#FFF8E7" />
      </g>
      <path d="M15 40 C20 54, 60 54, 65 40 L56 37 L24 37 Z" fill="url(#brassMetal)" stroke="#6B4414" strokeWidth="1.2" />
      <path d="M36 52 L44 52 L43 104 L37 104 Z" fill="url(#brassMetal)" stroke="#6B4414" strokeWidth="1" />
      <ellipse cx="40" cy="69" rx="7.5" ry="3.5" fill="url(#brassMetal)" stroke="#6B4414" strokeWidth="1" />
      <ellipse cx="40" cy="86" rx="6.5" ry="3" fill="url(#brassMetal)" stroke="#6B4414" strokeWidth="1" />
      <path d="M19 118 C24 105, 56 105, 61 118 Z" fill="url(#brassMetal)" stroke="#6B4414" strokeWidth="1.2" />
      <rect x="15" y="118" width="50" height="5" rx="2.5" fill="#A67C24" />
    </svg>
  );
}

/**
 * Premium Multicoloured Heritage Rangoli
 */
export function MulticolourRangoli({ className = 'w-72 h-24' }) {
  return (
    <svg viewBox="0 0 340 116" fill="none" className={className} aria-hidden="true">
      <ellipse cx="170" cy="60" rx="156" ry="44" fill="#FFF8E7" fillOpacity="0.14" />
      <ellipse cx="170" cy="60" rx="142" ry="38" stroke="#F8E7A1" strokeWidth="1.6" strokeDasharray="6 5" />
      <ellipse cx="170" cy="60" rx="108" ry="29" fill="#006D77" fillOpacity="0.55" stroke="#D4AF37" strokeWidth="2" />
      <ellipse cx="170" cy="60" rx="72" ry="20" fill="#801B40" stroke="#E88C24" strokeWidth="1.8" />
      <ellipse cx="170" cy="60" rx="38" ry="11" fill="#512B81" stroke="#F8E7A1" strokeWidth="1.4" />
      {[-112, -80, -48, 0, 48, 80, 112].map((dx, i) => (
        <g key={dx} transform={`translate(${170 + dx}, 60)`}>
          <circle cx="0" cy="-24" r="5" fill={i % 2 === 0 ? '#E88C24' : '#C52C72'} />
          <circle cx="0" cy="24" r="5" fill={i % 2 === 0 ? '#C52C72' : '#E88C24'} />
          <circle cx="0" cy="0" r="3" fill="#FFF8E7" />
        </g>
      ))}
      <circle cx="170" cy="60" r="11" fill="#E88C24" stroke="#FFF8E7" strokeWidth="2" />
      <circle cx="170" cy="60" r="4.5" fill="#C52C72" />
    </svg>
  );
}

/**
 * Pink & White Lotus Flower Ornament
 */
export function PinkWhiteLotus({ className = 'w-16 h-10' }) {
  return (
    <svg viewBox="0 0 90 54" fill="none" className={className} aria-hidden="true">
      <path d="M45 6 C54 18, 54 34, 45 43 C36 34, 36 18, 45 6 Z" fill="#C52C72" stroke="#F8E7A1" strokeWidth="1" />
      <path d="M45 43 C31 36, 24 22, 29 12 C38 17, 44 29, 45 43 Z" fill="#F7D8E4" stroke="#D4AF37" strokeWidth="1" />
      <path d="M45 43 C59 36, 66 22, 61 12 C52 17, 46 29, 45 43 Z" fill="#F7D8E4" stroke="#D4AF37" strokeWidth="1" />
      <path d="M45 43 C24 41, 12 31, 12 20 C24 22, 36 31, 45 43 Z" fill="#FFF8E7" stroke="#D4AF37" strokeWidth="1" />
      <path d="M45 43 C66 41, 78 31, 78 20 C66 22, 54 31, 45 43 Z" fill="#FFF8E7" stroke="#D4AF37" strokeWidth="1" />
      <path d="M22 46 Q45 52 68 46" stroke="#064E3B" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}

/**
 * Compact Golden Floral Divider for Family Name Groups
 */
export function FamilyFloralDivider({ className = 'my-2.5', light = false }) {
  const strokeColor = light ? '#F8E7A1' : '#D4AF37';
  const dotColor = light ? '#F7D8E4' : '#C52C72';
  return (
    <div className={`flex items-center justify-center gap-2.5 ${className}`} aria-hidden="true">
      <span
        className="h-[1px] w-12 sm:w-20"
        style={{
          background: `linear-gradient(90deg, transparent, ${strokeColor})`,
        }}
      />
      <svg viewBox="0 0 44 20" fill="none" className="h-4 w-9 shrink-0">
        <path d="M22 2 C26 7, 26 13, 22 18 C18 13, 18 7, 22 2 Z" fill={dotColor} stroke={strokeColor} strokeWidth="0.9" />
        <path d="M22 14 C15 13, 11 8, 12 4 C17 6, 20 10, 22 14 Z" fill={light ? '#F8E7A1' : '#F7D8E4'} stroke={strokeColor} strokeWidth="0.8" />
        <path d="M22 14 C29 13, 33 8, 32 4 C27 6, 24 10, 22 14 Z" fill={light ? '#F8E7A1' : '#F7D8E4'} stroke={strokeColor} strokeWidth="0.8" />
        <circle cx="6" cy="10" r="1.8" fill={strokeColor} />
        <circle cx="38" cy="10" r="1.8" fill={strokeColor} />
      </svg>
      <span
        className="h-[1px] w-12 sm:w-20"
        style={{
          background: `linear-gradient(270deg, transparent, ${strokeColor})`,
        }}
      />
    </div>
  );
}

/**
 * Realistic Golden Scissors SVG for Ribbon-Cutting Ceremony
 */
export function GoldenScissors({ className = 'h-16 w-20', snipping = false }) {
  return (
    <svg viewBox="0 0 120 90" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="scissorGold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#A67C24" />
          <stop offset="38%" stopColor="#F8E7A1" />
          <stop offset="70%" stopColor="#D4AF37" />
          <stop offset="100%" stopColor="#B8860B" />
        </linearGradient>
      </defs>
      {/* Top Blade + Handle */}
      <g
        style={{
          transformOrigin: '60px 45px',
          transform: snipping ? 'rotate(6deg)' : 'rotate(-16deg)',
          transition: 'transform 0.35s cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      >
        <path d="M58 43 L114 34 L106 43 L58 49 Z" fill="url(#scissorGold)" stroke="#6B4414" strokeWidth="1.2" />
        <line x1="60" y1="45" x2="26" y2="27" stroke="url(#scissorGold)" strokeWidth="5.5" strokeLinecap="round" />
        <ellipse cx="20" cy="24" rx="13" ry="9" transform="rotate(-14 20 24)" stroke="url(#scissorGold)" strokeWidth="5" fill="none" />
      </g>
      {/* Bottom Blade + Handle */}
      <g
        style={{
          transformOrigin: '60px 45px',
          transform: snipping ? 'rotate(-6deg)' : 'rotate(16deg)',
          transition: 'transform 0.35s cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      >
        <path d="M58 47 L114 56 L106 47 L58 41 Z" fill="url(#scissorGold)" stroke="#6B4414" strokeWidth="1.2" />
        <line x1="60" y1="45" x2="26" y2="63" stroke="url(#scissorGold)" strokeWidth="5.5" strokeLinecap="round" />
        <ellipse cx="20" cy="66" rx="13" ry="9" transform="rotate(14 20 66)" stroke="url(#scissorGold)" strokeWidth="5" fill="none" />
      </g>
      {/* Pivot Gem */}
      <circle cx="60" cy="45" r="5" fill="#801B40" stroke="#F8E7A1" strokeWidth="1.8" />
    </svg>
  );
}

/**
 * Animated Golden Ornamental Divider
 */
export function GoldenDivider({ className = 'my-6', light = false }) {
  return (
    <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
      <div
        className={`h-[1.5px] w-16 sm:w-28 bg-gradient-to-r from-transparent ${
          light ? 'via-[#F8E7A1] to-[#D4AF37]' : 'via-[#D4AF37] to-[#A67C24]'
        }`}
      />
      <PinkWhiteLotus className="w-12 h-8 shrink-0" />
      <div
        className={`h-[1.5px] w-16 sm:w-28 bg-gradient-to-l from-transparent ${
          light ? 'via-[#F8E7A1] to-[#D4AF37]' : 'via-[#D4AF37] to-[#A67C24]'
        }`}
      />
    </div>
  );
}

/**
 * Ornamental Gold & Lotus Corner Flourish
 */
export function CornerFloralFlourish({ position = 'top-left', className = '' }) {
  const rotateMap = {
    'top-left': 'rotate-0',
    'top-right': 'scale-x-[-1]',
    'bottom-left': 'scale-y-[-1]',
    'bottom-right': 'scale-[-1]',
  };
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      className={`pointer-events-none select-none ${rotateMap[position]} ${className}`}
      aria-hidden="true"
    >
      <path d="M10 98 L10 22 Q10 10 22 10 L98 10" stroke="#D4AF37" strokeWidth="2" />
      <path d="M18 84 L18 26 Q18 18 26 18 L84 18" stroke="#F8E7A1" strokeWidth="1" opacity="0.75" />
      <path d="M26 26 C40 19, 49 28, 39 39 C30 43, 24 34, 26 26 Z" fill="#064E3B" opacity="0.75" />
      <path d="M46 17 C58 11, 68 18, 57 27 C50 30, 43 24, 46 17 Z" fill="#006D77" opacity="0.65" />
      <path d="M17 46 C11 58, 18 68, 27 57 C30 50, 24 43, 17 46 Z" fill="#006D77" opacity="0.65" />
      <circle cx="24" cy="24" r="8.5" fill="#C52C72" />
      <circle cx="24" cy="24" r="4.8" fill="#F7D8E4" />
      <circle cx="24" cy="24" r="2.2" fill="#D4AF37" />
    </svg>
  );
}

/**
 * Multicoloured Falling Marigold, Pink Rose & White Jasmine Petals + Golden Particles
 */
export function AmbientPetalsAndParticles({ burst = false, count = 18 }) {
  const prefersReducedMotion = useReducedMotion();

  const items = useMemo(() => {
    const total = burst ? 42 : count;
    const petalColors = ['#E88C24', '#C52C72', '#F7D8E4', '#FFF8E7'];
    return Array.from({ length: total }, (_, idx) => {
      const seed = (idx * 37 + 17) % 100;
      const isParticle = idx % 4 === 0;
      return {
        id: idx,
        left: `${(seed * 1.03) % 97}%`,
        delay: burst ? (idx % 10) * 0.06 : (idx % 9) * 1.1,
        duration: burst ? 3.2 + (idx % 4) * 0.55 : 10 + (idx % 5) * 1.8,
        size: isParticle ? 4 + (idx % 4) * 2 : 9 + (idx % 4) * 3,
        drift: (idx % 2 === 0 ? 1 : -1) * (16 + (idx % 5) * 9),
        isParticle,
        color: petalColors[idx % petalColors.length],
      };
    });
  }, [burst, count]);

  if (prefersReducedMotion) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-20 overflow-hidden" aria-hidden="true">
      {items.map((item) => (
        <motion.div
          key={`${burst ? 'burst' : 'ambient'}-${item.id}`}
          initial={{ y: burst ? -30 : -50, x: 0, opacity: 0, rotate: 0 }}
          animate={{
            y: ['0vh', '108vh'],
            x: [0, item.drift, -item.drift * 0.5, item.drift * 0.3],
            opacity: burst ? [0, 0.95, 0.9, 0] : [0, 0.65, 0.6, 0],
            rotate: item.isParticle ? [0, 180] : [0, 160, 320],
          }}
          transition={{
            duration: item.duration,
            delay: item.delay,
            repeat: burst ? 0 : Infinity,
            ease: 'linear',
          }}
          style={{ position: 'absolute', left: item.left, top: 0 }}
        >
          {item.isParticle ? (
            <span
              className="block rounded-full bg-[#F8E7A1] shadow-[0_0_10px_rgba(212,175,55,0.85)]"
              style={{ width: item.size, height: item.size, opacity: 0.78 }}
            />
          ) : (
            <svg width={item.size * 1.4} height={item.size * 1.4} viewBox="0 0 24 24" fill="none">
              <path
                d="M12 2 C18 6, 20 15, 12 22 C4 15, 6 6, 12 2 Z"
                fill={item.color}
                fillOpacity="0.88"
              />
              <path d="M12 5 C14 10, 14 15, 12 19" stroke="#D4AF37" strokeWidth="0.8" strokeOpacity="0.5" />
            </svg>
          )}
        </motion.div>
      ))}
    </div>
  );
}
