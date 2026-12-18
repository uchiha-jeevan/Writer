import { useId } from 'react';
import './MarchArtwork.css';

interface MarchArtworkProps {
  variant?: 'card' | 'modal';
}

const DUST_MOTES = [
  { cx: 118, cy: 110, r: 2.4, dur: '9s', del: '0s', dx: '18px', dy: '-26px' },
  { cx: 174, cy: 165, r: 1.9, dur: '11s', del: '-2s', dx: '-14px', dy: '-32px' },
  { cx: 230, cy: 132, r: 2.6, dur: '8.5s', del: '-4s', dx: '20px', dy: '-20px' },
  { cx: 295, cy: 205, r: 1.7, dur: '12s', del: '-1.5s', dx: '-18px', dy: '-28px' },
  { cx: 146, cy: 255, r: 2.1, dur: '10s', del: '-5s', dx: '15px', dy: '-24px' },
  { cx: 258, cy: 278, r: 2.3, dur: '9.5s', del: '-3s', dx: '-12px', dy: '-30px' },
  { cx: 342, cy: 175, r: 1.8, dur: '11.5s', del: '-6s', dx: '16px', dy: '-22px' },
  { cx: 196, cy: 332, r: 2.5, dur: '10.5s', del: '-2.5s', dx: '-16px', dy: '-24px' },
  { cx: 318, cy: 316, r: 1.6, dur: '13s', del: '-4.5s', dx: '14px', dy: '-26px' },
  { cx: 392, cy: 245, r: 2.1, dur: '9.2s', del: '-1s', dx: '-10px', dy: '-22px' },
  { cx: 430, cy: 330, r: 1.8, dur: '10.8s', del: '-3.5s', dx: '12px', dy: '-25px' },
];

/**
 * Bespoke animated editorial artwork for "Someone I Met in March"
 * Depiction: Warm March morning sunbeams through classroom grilles onto a teak exam desk,
 * open ruled notebook, blue fountain pen, folded paper note, and floating dust motes.
 */
export function MarchArtwork({ variant = 'card' }: MarchArtworkProps) {
  const uid = useId().replace(/:/g, '');
  const wallId = `marchWall-${uid}`;
  const beamId = `marchBeam-${uid}`;
  const deskId = `marchDesk-${uid}`;
  const leftId = `marchLeft-${uid}`;
  const rightId = `marchRight-${uid}`;
  const penId = `marchPen-${uid}`;
  const glowId = `marchGlow-${uid}`;
  const shadowId = `marchShadow-${uid}`;

  return (
    <div className={`march-scene march-scene--${variant}`} aria-hidden="true">
      <svg
        viewBox="0 0 600 800"
        preserveAspectRatio="xMidYMid slice"
        className="march-svg"
      >
        <defs>
          <linearGradient id={wallId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F5E6CC" />
            <stop offset="48%" stopColor="#DFC29A" />
            <stop offset="100%" stopColor="#8E6748" />
          </linearGradient>

          <linearGradient id={beamId} x1="0%" y1="0%" x2="90%" y2="100%">
            <stop offset="0%" stopColor="#FFF7E2" stopOpacity="0.86" />
            <stop offset="45%" stopColor="#F6D58E" stopOpacity="0.44" />
            <stop offset="100%" stopColor="#D7894E" stopOpacity="0" />
          </linearGradient>

          <linearGradient id={deskId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#94603C" />
            <stop offset="42%" stopColor="#704429" />
            <stop offset="100%" stopColor="#3B2216" />
          </linearGradient>

          <linearGradient id={leftId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFDF7" />
            <stop offset="100%" stopColor="#EFE2CD" />
          </linearGradient>

          <linearGradient id={rightId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F9F1E2" />
            <stop offset="100%" stopColor="#E4D2B7" />
          </linearGradient>

          <linearGradient id={penId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#1B2E4B" />
            <stop offset="50%" stopColor="#304E78" />
            <stop offset="100%" stopColor="#142238" />
          </linearGradient>

          <radialGradient id={glowId} cx="22%" cy="16%" r="65%">
            <stop offset="0%" stopColor="#FFF6DB" stopOpacity="0.92" />
            <stop offset="45%" stopColor="#F1BD6E" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#C85A32" stopOpacity="0" />
          </radialGradient>

          <filter id={shadowId} x="-15%" y="-15%" width="130%" height="130%">
            <feDropShadow dx="0" dy="10" stdDeviation="9" floodColor="#25150D" floodOpacity="0.35" />
          </filter>
        </defs>

        <rect width="600" height="800" fill={`url(#${wallId})`} />
        <rect width="600" height="800" fill={`url(#${glowId})`} />

        {/* Window Frame & Outside Warm Foliage Haze */}
        <g opacity="0.88">
          <rect x="-20" y="34" width="215" height="325" fill="#FBF1DC" />
          <circle cx="52" cy="140" r="68" fill="#D5B67E" opacity="0.35" />
          <circle cx="112" cy="95" r="54" fill="#B9925B" opacity="0.28" />
          <circle cx="38" cy="240" r="58" fill="#C49A60" opacity="0.26" />
          <g stroke="#513626" strokeWidth="7" opacity="0.72">
            <line x1="38" y1="34" x2="38" y2="359" />
            <line x1="94" y1="34" x2="94" y2="359" />
            <line x1="150" y1="34" x2="150" y2="359" />
            <line x1="-20" y1="142" x2="195" y2="142" />
            <line x1="-20" y1="252" x2="195" y2="252" />
          </g>
          <rect
            x="-24"
            y="30"
            width="224"
            height="334"
            fill="none"
            stroke="#422A1D"
            strokeWidth="12"
          />
        </g>

        {/* Chalkboard edge in soft background focus */}
        <rect x="330" y="64" width="290" height="230" rx="4" fill="#2A332D" opacity="0.22" />
        <rect x="330" y="290" width="290" height="12" fill="#5D3A24" opacity="0.3" />

        {/* Teak Wooden Classroom Desk Perspective */}
        <g>
          <polygon points="0,420 600,382 600,800 0,800" fill={`url(#${deskId})`} />
          <g stroke="#321B10" strokeOpacity="0.22" fill="none" strokeWidth="1.5">
            <path d="M 0 475 Q 240 448 600 462" />
            <path d="M 0 532 Q 310 508 600 524" />
            <path d="M 0 618 Q 220 598 600 608" />
            <path d="M 0 704 Q 340 688 600 712" />
          </g>
          <polygon points="0,736 600,722 600,800 0,800" fill="#29170E" opacity="0.86" />
        </g>

        {/* Window Grille Shadows Cast Across Wall and Desk */}
        <g opacity="0.22" fill="#3D2214">
          <polygon points="188,142 600,480 600,518 188,162" />
          <polygon points="188,252 600,632 600,672 188,274" />
          <polygon points="188,359 600,762 600,800 188,382" />
        </g>

        {/* Open Ruled Exam Notebook */}
        <g transform="translate(300 555) rotate(-9)" filter={`url(#${shadowId})`}>
          <rect x="-152" y="-108" width="304" height="216" rx="6" fill="#46291D" />
          <path d="M -144 -100 L 0 -98 L 0 100 L -144 98 Z" fill={`url(#${leftId})`} />
          <path d="M 0 -98 L 144 -100 L 144 98 L 0 100 Z" fill={`url(#${rightId})`} />
          <line x1="0" y1="-98" x2="0" y2="100" stroke="#A68B6B" strokeWidth="2.5" opacity="0.65" />
          <line x1="-114" y1="-99" x2="-114" y2="98" stroke="#C85A32" strokeWidth="1.2" opacity="0.55" />
          <line x1="28" y1="-98" x2="28" y2="99" stroke="#C85A32" strokeWidth="1.2" opacity="0.45" />
          <g stroke="#8AA0B8" strokeWidth="0.9" opacity="0.45">
            {[-72, -52, -32, -12, 8, 28, 48, 68].map((y) => (
              <g key={y}>
                <line x1="-136" y1={y} x2="-8" y2={y} />
                <line x1="8" y1={y} x2="136" y2={y} />
              </g>
            ))}
          </g>
          <g stroke="#293E5C" strokeWidth="1.5" strokeLinecap="round" opacity="0.45" fill="none">
            <path d="M -105 -54 Q -80 -57 -48 -53" />
            <path d="M -105 -34 Q -72 -36 -30 -33" />
            <path d="M -105 -14 Q -85 -16 -62 -13" />
            <path d="M 36 -54 Q 78 -56 112 -53" />
            <path d="M 36 -34 Q 65 -36 96 -33" />
          </g>
        </g>

        {/* Folded Paper Note beside Notebook */}
        <g transform="translate(454 648) rotate(14)" filter={`url(#${shadowId})`}>
          <polygon points="-44,-28 46,-32 52,24 -38,30" fill="#FCF5E5" />
          <polygon points="-44,-28 46,-32 4,4" fill="#EADAC0" opacity="0.72" />
          <line x1="-44" y1="-28" x2="4" y2="4" stroke="#CBB594" strokeWidth="1" />
          <line x1="46" y1="-32" x2="4" y2="4" stroke="#CBB594" strokeWidth="1" />
        </g>

        {/* Classic Blue & Brass Fountain Pen */}
        <g transform="translate(385 575) rotate(28)" filter={`url(#${shadowId})`}>
          <rect x="-8" y="-82" width="14" height="122" rx="6" fill={`url(#${penId})`} />
          <rect x="-8.5" y="-12" width="15" height="6" fill="#D5A65A" />
          <rect x="6" y="-76" width="3" height="44" rx="1.5" fill="#D5A65A" />
          <polygon points="-6,40 4,40 -1,62" fill="#E3C184" />
          <circle cx="-1" cy="50" r="1.4" fill="#2A1C12" />
        </g>

        {/* Animated Diagonal Sunbeam Shafts */}
        <g className="march-sunbeams">
          <polygon points="-40,12 185,0 620,470 620,695 0,210" fill={`url(#${beamId})`} />
          <polygon points="40,100 198,86 620,565 620,760 0,320" fill={`url(#${beamId})`} opacity="0.68" />
        </g>

        {/* Floating Golden Dust Motes */}
        <g>
          {DUST_MOTES.map((mote, i) => (
            <circle
              key={i}
              cx={mote.cx}
              cy={mote.cy}
              r={mote.r}
              fill="#FFF8DF"
              className="march-dust"
              style={
                {
                  '--mote-dur': mote.dur,
                  '--mote-del': mote.del,
                  '--mote-dx': mote.dx,
                  '--mote-dy': mote.dy,
                } as React.CSSProperties
              }
            />
          ))}
        </g>
      </svg>
    </div>
  );
}
