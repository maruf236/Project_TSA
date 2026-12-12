// Drawing pieces used by the scenes: a motorbike with two riders, skylines, a mosque, trees, pins, clouds, a university.
// Everything is inline SVG (no image files, no network), so it loads at once and works with the site's security policy.
import { useId } from 'react'

export const useUid = () => 'pb' + useId().replace(/[^a-zA-Z0-9]/g, '')   // unique ids, so two drawings on one page never clash

export function rng(seed) {                                                  // same seed = same drawing every time
  let a = seed
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

// One moving layer (the pointer moves far layers a little and near layers more).
export function Layer({ d = 10, children }) {
  return <div className="pb-layer" style={{ '--d': d }}>{children}</div>
}
// lift: moves the ground layers up a little, so the road is not hidden behind the page footer.
export function Canvas({ children, lift = 0 }) {
  return <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMax slice" focusable="false">{lift ? <g transform={`translate(0 ${-lift})`}>{children}</g> : children}</svg>
}

export function Windows({ id, color = '#FFE9B0', opacity = 0.7 }) {          // goes inside <defs>
  return (
    <pattern id={id} width="16" height="20" patternUnits="userSpaceOnUse">
      <rect x="4" y="5" width="6" height="8" rx="1" fill={color} opacity={opacity} />
    </pattern>
  )
}

export function Skyline({ y, fill, seed = 1, min = 70, max = 220, wmin = 34, wmax = 84, from = -20, to = 1460, win }) {
  const r = rng(seed)
  const list = []
  for (let x = from; x < to; ) {
    const w = Math.round(wmin + r() * (wmax - wmin))
    list.push({ x, w, h: Math.round(min + r() * (max - min)), step: r() > 0.62, ant: r() > 0.86 })
    x += w
  }
  return (
    <g>
      {list.map((b, i) => (
        <g key={i}>
          <rect x={b.x} y={y - b.h} width={b.w} height={b.h + 60} fill={fill} stroke={fill} strokeWidth="1" />
          {b.step && <rect x={b.x + b.w * 0.18} y={y - b.h - 16} width={b.w * 0.64} height="18" fill={fill} />}
          {b.ant && <rect x={b.x + b.w / 2 - 1.5} y={y - b.h - 46} width="3" height="32" fill={fill} />}
          {win && <rect x={b.x} y={y - b.h} width={b.w} height={b.h} fill={`url(#${win})`} />}
        </g>
      ))}
    </g>
  )
}

export function Mosque({ x, y, s = 1, fill }) {                              // dome + two minarets, a familiar shape in Dhaka
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} fill={fill}>
      <rect x="-100" y="-70" width="200" height="72" />
      <path d="M-62 -70 A62 62 0 0 1 62 -70 Z" />
      <rect x="-3" y="-160" width="6" height="26" />
      <path d="M-70 -70 A24 24 0 0 1 -22 -70 Z" />
      <path d="M22 -70 A24 24 0 0 1 70 -70 Z" />
      {[-128, 112].map((mx) => (
        <g key={mx}>
          <rect x={mx} y="-150" width="16" height="152" />
          <path d={`M${mx - 3} -150 L${mx + 8} -184 L${mx + 19} -150 Z`} />
          <rect x={mx - 3} y="-110" width="22" height="6" />
        </g>
      ))}
    </g>
  )
}

export function Palm({ x, y, s = 1, trunk = '#7FA391', leaf = '#8EC3A6' }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M0 0 Q9 -54 -2 -108" stroke={trunk} strokeWidth="6" fill="none" strokeLinecap="round" />
      {[-165, -130, -96, -52, -12, 24, 150].map((a) => (
        <ellipse key={a} cx="22" cy="0" rx="26" ry="5.5" fill={leaf} transform={`translate(-2 -108) rotate(${a})`} />
      ))}
    </g>
  )
}

export function Tree({ x, y, s = 1, trunk = '#8AA597', leaf = '#9CCDB0' }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x="-5" y="-46" width="10" height="46" rx="3" fill={trunk} />
      <circle cx="0" cy="-70" r="34" fill={leaf} />
      <circle cx="-26" cy="-52" r="22" fill={leaf} />
      <circle cx="26" cy="-54" r="24" fill={leaf} />
    </g>
  )
}

export function Cloud({ x, y, s = 1, o = 0.85, dur = 60, delay = 0 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
      <g className="pb-drift" style={{ animationDuration: `${dur}s`, animationDelay: `${delay}s` }}>
        <ellipse cx="0" cy="0" rx="74" ry="22" fill="#fff" />
        <ellipse cx="-32" cy="-14" rx="34" ry="22" fill="#fff" />
        <ellipse cx="22" cy="-22" rx="40" ry="26" fill="#fff" />
      </g>
    </g>
  )
}

export function Birds({ x, y, s = 1, color = '#7C8DA3' }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} stroke={color} strokeWidth="2.4" fill="none" strokeLinecap="round">
      <g className="pb-drift" style={{ animationDuration: '30s' }}>
        <path d="M0 0 q9 -9 18 0 q9 -9 18 0" />
        <path d="M50 -16 q7 -7 14 0 q7 -7 14 0" />
        <path d="M-22 -24 q6 -6 12 0 q6 -6 12 0" />
      </g>
    </g>
  )
}

export function Pin({ x, y, color = '#2A7F8E', s = 1, delay = 0 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse className="pb-pulse" cx="0" cy="0" rx="22" ry="8" fill={color} opacity="0.4" style={{ animationDelay: `${delay}s` }} />
      <g className="pb-float" style={{ animationDelay: `${delay}s` }}>
        <path d="M0 -2 C-12 -20 -20 -30 -20 -44 A20 20 0 1 1 20 -44 C20 -30 12 -20 0 -2 Z" fill={color} />
        <circle cy="-44" r="8" fill="#fff" />
      </g>
    </g>
  )
}

function Wheel({ cx, cy }) {
  return (
    <g transform={`translate(${cx} ${cy})`}>
      <circle r="18" fill="#111827" />
      <circle r="12.5" fill="#E2E8F0" />
      <g className="pb-spin">
        {[0, 60, 120].map((a) => <line key={a} x1="-12" x2="12" y1="0" y2="0" stroke="#64748B" strokeWidth="1.8" transform={`rotate(${a})`} />)}
      </g>
      <circle r="4" fill="#475569" />
    </g>
  )
}

// A motorbike carrying a rider and a student with a backpack. Drawn in a 200 x 120 box, wheels touch y = 106.
export function Bike({ beam = false, className = '' }) {
  return (
    <g className={className}>
      <ellipse cx="100" cy="108" rx="84" ry="4.5" fill="#0F172A" opacity="0.16" />
      {beam && <path d="M150 62 L260 34 L260 100 Z" fill="#FFF3C4" opacity="0.28" />}
      <Wheel cx={46} cy={88} />
      <Wheel cx={152} cy={88} />
      <path d="M24 82 Q38 62 68 64 L72 71 Q48 70 34 86 Z" fill="#1F3A5F" />
      <path d="M46 88 L88 84" stroke="#475569" strokeWidth="5" strokeLinecap="round" />
      <path d="M80 74 h32 q7 0 7 7 v11 q0 6 -7 6 h-28 q-7 0 -7 -6 v-12 q0 -6 3 -6z" fill="#334155" />
      <rect x="88" y="80" width="18" height="10" rx="3" fill="#64748B" />
      <path d="M84 97 L52 100 L40 98" stroke="#94A3B8" strokeWidth="5" strokeLinecap="round" fill="none" />
      <path d="M78 67 Q92 52 118 56 Q130 58 133 67 L121 75 L80 75 Z" fill="#2A7F8E" />
      <path d="M88 62 Q100 56 116 59" stroke="#fff" strokeOpacity="0.55" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <path d="M44 67 Q58 61 80 65 L80 73 L46 73 Z" fill="#0F172A" />
      <path d="M126 60 L150 88" stroke="#64748B" strokeWidth="5" strokeLinecap="round" />
      <path d="M139 71 Q157 66 167 81 L159 81 Q153 75 141 77 Z" fill="#1F3A5F" />
      <path d="M124 56 L137 49" stroke="#0F172A" strokeWidth="4" strokeLinecap="round" />
      <path d="M134 57 q11 -3 13 6 q-9 4 -13 -2 z" fill="#FDE68A" />
      {/* passenger (student with a backpack) */}
      <path d="M60 67 L86 73 L82 94" stroke="#1E293B" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <rect x="44" y="40" width="13" height="23" rx="4" fill="#F59E0B" transform="rotate(-8 50 52)" />
      <path d="M57 68 Q55 47 65 39 L73 45 Q67 55 69 68 Z" fill="#1F3A5F" />
      <path d="M67 48 L90 56" stroke="#1F3A5F" strokeWidth="5.5" strokeLinecap="round" />
      <circle cx="67" cy="31" r="8.5" fill="#FDE68A" />
      <path d="M59 30 q8 -11 17 -1 q-1 -4 -8 -5 q-8 0 -9 6z" fill="#F59E0B" />
      {/* rider */}
      <path d="M92 66 L117 71 L111 93" stroke="#1E293B" strokeWidth="8.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d="M88 68 Q89 46 104 37 L113 43 Q105 53 103 68 Z" fill="#F97316" />
      <path d="M107 44 L131 52" stroke="#F97316" strokeWidth="6" strokeLinecap="round" />
      <circle cx="136" cy="51" r="3.4" fill="#1E293B" />
      <circle cx="110" cy="30" r="10" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.5" />
      <path d="M113 28 q9 0 9 6 l-10 2 z" fill="#1E293B" />
      <path d="M101 29 q3 -9 11 -9" stroke="#F97316" strokeWidth="2.4" fill="none" strokeLinecap="round" />
    </g>
  )
}

// A university building with columns, a clock and the national flag (green with a red disc).
export function Campus({ x, y, s = 1, wall = '#C6D6E6', trim = '#E9F0F7', roof = '#B5C9DC', win }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x="-300" y="-92" width="170" height="92" fill={wall} />
      <rect x="130" y="-92" width="170" height="92" fill={wall} />
      {win && <rect x="-300" y="-92" width="170" height="92" fill={`url(#${win})`} />}
      {win && <rect x="130" y="-92" width="170" height="92" fill={`url(#${win})`} />}
      <rect x="-150" y="-140" width="300" height="140" fill={wall} />
      <path d="M-170 -140 L0 -206 L170 -140 Z" fill={roof} />
      <circle cx="0" cy="-160" r="17" fill={trim} stroke="#9FB6CC" strokeWidth="3" />
      <path d="M0 -172 V-160 H8" stroke="#6B84A0" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      {[-110, -66, -22, 22, 66, 110].map((cx) => <rect key={cx} x={cx - 7} y="-124" width="14" height="112" fill={trim} />)}
      <rect x="-160" y="-12" width="320" height="12" fill={trim} />
      <rect x="-176" y="0" width="352" height="10" fill={roof} />
      <line x1="0" y1="-206" x2="0" y2="-270" stroke="#6B84A0" strokeWidth="3" />
      <g className="pb-wave">
        <rect x="2" y="-270" width="44" height="28" fill="#00775A" />
        <circle cx="22" cy="-256" r="8" fill="#E5384F" />
      </g>
    </g>
  )
}

// Small line icons for the quiet scenes.
export function Icon({ name, x, y, s = 1, color = '#1F3A5F', o = 0.2, delay = 0 }) {
  const paths = {
    pin: <><path d="M0 22 C-10 8 -16 2 -16 -8 A16 16 0 1 1 16 -8 C16 2 10 8 0 22 Z" /><circle cy="-8" r="5.5" /></>,
    shield: <><path d="M0 -24 L20 -16 V2 C20 14 10 22 0 26 C-10 22 -20 14 -20 2 V-16 Z" /><path d="M-8 0 L-2 7 L9 -6" /></>,
    bell: <><path d="M-14 8 V-4 A14 14 0 0 1 14 -4 V8 L19 14 H-19 Z" /><path d="M-5 20 A5 5 0 0 0 5 20" /></>,
    wallet: <><rect x="-22" y="-14" width="44" height="30" rx="6" /><path d="M-22 -4 H22" /><circle cx="12" cy="6" r="3" /></>,
    check: <><circle r="18" /><path d="M-8 0 L-2 7 L9 -6" /></>,
    cap: <><path d="M-26 -4 L0 -16 L26 -4 L0 8 Z" /><path d="M-14 2 V14 C-6 20 6 20 14 14 V2" /><path d="M26 -4 V12" /></>,
    book: <><rect x="-16" y="-22" width="32" height="42" rx="4" /><path d="M-8 -22 V20" /><path d="M0 -10 H9" /><path d="M0 -3 H9" /></>,
    card: <><rect x="-26" y="-16" width="52" height="32" rx="6" /><path d="M-26 -6 H26" /><path d="M-18 6 H-6" /></>,
    bike: <><circle cx="-16" cy="8" r="9" /><circle cx="16" cy="8" r="9" /><path d="M-16 8 L-4 -8 H10 L16 8 M-4 -8 L2 8 H-16 M10 -8 L8 -14 H14" /></>,
  }
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
      <g className="pb-float-slow" style={{ animationDelay: `${delay}s` }} fill="none" stroke={color} strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
        {paths[name]}
      </g>
    </g>
  )
}
