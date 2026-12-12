// The backgrounds. One scene per theme (see themes.js). Every scene is made of 2-4 layers that drift slightly with the pointer.
// Colours are kept light so the dark blue headings and the white cards stay easy to read on top of them.
import { Bike, Birds, Campus, Canvas, Cloud, Icon, Layer, Mosque, Palm, Pin, Skyline, Tree, Windows, rng, useUid } from './art.jsx'

const url = (id) => `url(#${id})`

function Road({ y = 800, h = 68, mark = '#fff' }) {
  return (
    <g>
      <rect x="0" y={y} width="1440" height={h} fill="#B8C7D8" />
      <rect x="0" y={y} width="1440" height="5" fill="#CBD7E4" />
      <rect x="0" y={y + h - 4} width="1440" height="4" fill="#A9BACD" />
      <line x1="0" y1={y + h / 2} x2="1440" y2={y + h / 2} stroke={mark} strokeWidth="4" strokeDasharray="46 34" opacity="0.85" className="pb-road" style={{ '--dash': 80 }} />
    </g>
  )
}

/* ---------- 1. Hero: Dhaka skyline, paddy fields, a bike on the road, a route between two pins ---------- */
function HeroScene() {
  const u = useUid()
  return (
    <>
      <Layer d={5}>
        <Canvas>
          <defs>
            <linearGradient id={`${u}s`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#D3E5F3" /><stop offset="0.55" stopColor="#EAF3F8" /><stop offset="1" stopColor="#FDEBD6" /></linearGradient>
            <radialGradient id={`${u}g`}><stop offset="0" stopColor="#FFE2B8" stopOpacity="0.95" /><stop offset="1" stopColor="#FFE2B8" stopOpacity="0" /></radialGradient>
          </defs>
          <rect width="1440" height="900" fill={url(`${u}s`)} />
          <circle cx="1130" cy="510" r="280" fill={url(`${u}g`)} />
          <circle cx="1130" cy="510" r="68" fill="#FFD9A0" opacity="0.9" />
          <Cloud x={260} y={150} s={1.3} dur={70} />
          <Cloud x={760} y={90} s={0.9} o={0.7} dur={90} delay={-20} />
          <Cloud x={1180} y={210} s={1.1} o={0.8} dur={80} delay={-40} />
          <Birds x={560} y={250} s={1.2} />
        </Canvas>
      </Layer>
      <Layer d={12}>
        <Canvas lift={56}>
          <defs><Windows id={`${u}w`} opacity={0.2} /></defs>
          <Skyline y={700} fill="#CDDCEA" seed={3} min={90} max={250} win={`${u}w`} />
          <path d="M300 430 C 560 150, 920 150, 1140 410" stroke="#2A7F8E" strokeWidth="4" fill="none" strokeLinecap="round" strokeDasharray="10 14" opacity="0.6" className="pb-dash" />
          <Pin x={300} y={430} color="#F97316" s={0.9} />
          <Pin x={1140} y={410} color="#2A7F8E" s={0.9} delay={1.2} />
        </Canvas>
      </Layer>
      <Layer d={20}>
        <Canvas lift={56}>
          <defs><Windows id={`${u}w`} opacity={0.28} /></defs>
          <Skyline y={748} fill="#B9CDE0" seed={11} min={60} max={190} wmin={40} wmax={96} win={`${u}w`} />
          <Mosque x={700} y={748} s={1.15} fill="#AEC3D8" />
        </Canvas>
      </Layer>
      <Layer d={32}>
        <Canvas lift={56}>
          <defs><linearGradient id={`${u}f`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#D4E9DA" /><stop offset="1" stopColor="#C2DDCB" /></linearGradient></defs>
          <rect x="0" y="744" width="1440" height="300" fill={url(`${u}f`)} />
          <Palm x={120} y={806} s={1.1} /><Tree x={250} y={806} s={0.8} /><Palm x={520} y={806} s={0.9} />
          <Tree x={900} y={806} s={0.75} /><Palm x={1010} y={806} s={1.15} /><Tree x={1300} y={806} s={0.85} />
          <Road y={800} h={68} />
          <rect x="0" y="868" width="1440" height="140" fill="#C5D8C9" />
          <g transform="translate(0 731) scale(1.2)"><g className="pb-ride"><Bike className="pb-bob" /></g></g>
        </Canvas>
      </Layer>
    </>
  )
}

/* ---------- 2. Auth: a friendly campus with the Bangladesh flag, a graduation cap, soft colour glows ---------- */
function AuthScene() {
  const u = useUid()
  const glow = (id, c) => <radialGradient id={`${u}${id}`}><stop offset="0" stopColor={c} stopOpacity="0.55" /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient>
  return (
    <>
      <Layer d={5}>
        <Canvas>
          <defs>
            <linearGradient id={`${u}s`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#E0EEF6" /><stop offset="0.6" stopColor="#F5FAFC" /><stop offset="1" stopColor="#FFF3E3" /></linearGradient>
            {glow('a', '#2A7F8E')}{glow('b', '#F97316')}{glow('c', '#1F3A5F')}
          </defs>
          <rect width="1440" height="900" fill={url(`${u}s`)} />
          <circle className="pb-float-slow" cx="220" cy="230" r="380" fill={url(`${u}a`)} opacity="0.5" />
          <circle className="pb-float-slow" cx="1240" cy="190" r="330" fill={url(`${u}b`)} opacity="0.4" style={{ animationDelay: '-5s' }} />
          <circle className="pb-float-slow" cx="720" cy="760" r="420" fill={url(`${u}c`)} opacity="0.16" style={{ animationDelay: '-9s' }} />
          <Cloud x={420} y={120} s={1} o={0.8} dur={80} /><Cloud x={980} y={260} s={0.8} o={0.7} dur={95} delay={-30} />
        </Canvas>
      </Layer>
      <Layer d={12}>
        <Canvas>
          <path d="M150 560 C 380 330, 700 300, 960 430" stroke="#2A7F8E" strokeWidth="4" fill="none" strokeLinecap="round" strokeDasharray="10 14" opacity="0.5" className="pb-dash" />
          <Pin x={150} y={570} color="#F97316" s={0.85} />
          <Icon name="cap" x={1010} y={380} s={1.7} color="#1F3A5F" o={0.5} />
          <Icon name="book" x={330} y={250} s={1.6} color="#2A7F8E" o={0.42} delay={-3} />
          <Icon name="shield" x={1230} y={470} s={1.5} color="#2A7F8E" o={0.4} delay={-6} />
        </Canvas>
      </Layer>
      <Layer d={22}>
        <Canvas lift={56}>
          <defs><Windows id={`${u}w`} opacity={0.4} /></defs>
          <Campus x={1110} y={770} s={1.15} win={`${u}w`} />
        </Canvas>
      </Layer>
      <Layer d={32}>
        <Canvas lift={56}>
          <defs><linearGradient id={`${u}f`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#D6EADB" /><stop offset="1" stopColor="#C3DFCA" /></linearGradient></defs>
          <rect x="0" y="770" width="1440" height="300" fill={url(`${u}f`)} />
          <path d="M1000 770 L1230 770 L1340 980 L880 980 Z" fill="#E6EEE8" opacity="0.9" />
          <Tree x={110} y={800} s={1} /><Tree x={250} y={800} s={0.75} /><Palm x={480} y={800} s={1} /><Palm x={600} y={800} s={0.8} />
          <Road y={822} h={58} />
          <g transform="translate(0 738) scale(1.05)"><g className="pb-ride-slow"><Bike className="pb-bob" /></g></g>
        </Canvas>
      </Layer>
    </>
  )
}

/* ---------- 3. Routes: a soft city map with a river, parks, and a glowing route between two pins ---------- */
function RoutesScene() {
  const u = useUid()
  const r = rng(21)
  const blocks = Array.from({ length: 70 }, () => ({ x: Math.round(r() * 1380), y: Math.round(r() * 840), w: 40 + Math.round(r() * 80), h: 30 + Math.round(r() * 60) }))
  const main = 'M240 790 L240 650 L430 650 L430 420 L710 420 L710 190 L990 190 L990 310 L1250 310'
  const alt = 'M180 330 L180 470 L560 470 L560 700 L880 700 L880 560 L1180 560 L1180 760'
  return (
    <>
      <Layer d={6}>
        <Canvas>
          <defs>
            <pattern id={`${u}g`} width="72" height="72" patternUnits="userSpaceOnUse"><path d="M72 0 H0 V72" fill="none" stroke="#E1EBF3" strokeWidth="3" /></pattern>
          </defs>
          <rect width="1440" height="900" fill="#EEF4F9" />
          <rect width="1440" height="900" fill={url(`${u}g`)} />
          {blocks.map((b, i) => <rect key={i} x={b.x} y={b.y} width={b.w} height={b.h} rx="6" fill="#E4ECF4" />)}
          {[160, 430, 710, 990, 1260].map((x) => <rect key={x} x={x - 7} y="0" width="14" height="900" fill="#DBE6F0" />)}
          {[190, 420, 650, 860].map((y) => <rect key={y} x="0" y={y - 7} width="1440" height="14" fill="#DBE6F0" />)}
          <path d="M-20 840 L1460 90" stroke="#DBE6F0" strokeWidth="20" />
          <path d="M-20 560 C 200 520, 360 650, 620 600 S 1000 470, 1180 560 S 1400 650, 1480 600 L1480 730 C 1300 770, 1180 690, 1000 650 S 700 770, 520 730 S 180 650, -20 710 Z" fill="#CBE3F1" />
          <path d="M-20 600 C 220 560, 380 690, 640 640 S 1010 510, 1190 600" stroke="#DCEEF8" strokeWidth="5" fill="none" />
          <rect x="190" y="200" width="190" height="130" rx="22" fill="#D6EBDC" /><rect x="1010" y="720" width="210" height="110" rx="22" fill="#D6EBDC" /><rect x="760" y="215" width="150" height="110" rx="22" fill="#D6EBDC" />
        </Canvas>
      </Layer>
      <Layer d={16}>
        <Canvas>
          <path d={alt} stroke="#F97316" strokeWidth="8" fill="none" strokeLinejoin="round" strokeLinecap="round" opacity="0.28" />
          <path d={alt} pathLength="1000" stroke="#F97316" strokeWidth="6" fill="none" strokeLinejoin="round" strokeLinecap="round" strokeDasharray="60 940" className="pb-comet" style={{ animationDuration: '11s', animationDelay: '-4s' }} opacity="0.75" />
          <path d={main} stroke="#2A7F8E" strokeWidth="10" fill="none" strokeLinejoin="round" strokeLinecap="round" opacity="0.3" />
          <path d={main} pathLength="1000" stroke="#2A7F8E" strokeWidth="7" fill="none" strokeLinejoin="round" strokeLinecap="round" strokeDasharray="70 930" className="pb-comet" opacity="0.9" />
          <Pin x={240} y={800} color="#F97316" s={1.05} />
          <Pin x={1250} y={318} color="#2A7F8E" s={1.05} delay={1.4} />
          <Pin x={180} y={338} color="#2A7F8E" s={0.7} delay={0.6} />
          <Pin x={1180} y={770} color="#F97316" s={0.7} delay={2} />
        </Canvas>
      </Layer>
    </>
  )
}

/* ---------- 4. Payments: calm and trustworthy, with a soft bKash pink ---------- */
function PaymentsScene() {
  const u = useUid()
  const glow = (id, c, o) => <radialGradient id={`${u}${id}`}><stop offset="0" stopColor={c} stopOpacity={o} /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient>
  return (
    <>
      <Layer d={5}>
        <Canvas>
          <defs>
            <linearGradient id={`${u}s`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#FFF4F9" /><stop offset="0.55" stopColor="#F3F7FB" /><stop offset="1" stopColor="#E7F2F5" /></linearGradient>
            {glow('a', '#E2136E', 0.5)}{glow('b', '#2A7F8E', 0.5)}{glow('c', '#F59E0B', 0.45)}
          </defs>
          <rect width="1440" height="900" fill={url(`${u}s`)} />
          <circle className="pb-float-slow" cx="1230" cy="170" r="360" fill={url(`${u}a`)} opacity="0.55" />
          <circle className="pb-float-slow" cx="190" cy="720" r="400" fill={url(`${u}b`)} opacity="0.45" style={{ animationDelay: '-6s' }} />
          <circle className="pb-float-slow" cx="760" cy="120" r="260" fill={url(`${u}c`)} opacity="0.3" style={{ animationDelay: '-10s' }} />
        </Canvas>
      </Layer>
      <Layer d={16}>
        <Canvas>
          <Icon name="shield" x={260} y={300} s={3.2} color="#2A7F8E" o={0.3} />
          <Icon name="card" x={1190} y={260} s={2.6} color="#E2136E" o={0.38} delay={-2} />
          <Icon name="wallet" x={1230} y={650} s={2.4} color="#1F3A5F" o={0.3} delay={-5} />
          <Icon name="check" x={170} y={640} s={2} color="#2A7F8E" o={0.32} delay={-8} />
          {[[480, 140], [900, 90], [1040, 780], [340, 820], [1340, 460], [90, 470]].map(([x, y], i) => (
            <circle key={i} className="pb-twinkle" cx={x} cy={y} r="5" fill="#E2136E" opacity="0.5" style={{ animationDelay: `${i * 0.7}s` }} />
          ))}
        </Canvas>
      </Layer>
      <Layer d={28}>
        <Canvas>
          <path className="pb-drift" style={{ animationDuration: '24s' }} d="M-120 800 C 120 740, 340 860, 620 800 S 1060 740, 1300 810 S 1480 800, 1600 780 V900 H-120 Z" fill="#E2136E" opacity="0.1" />
          <path className="pb-drift" style={{ animationDuration: '30s', animationDirection: 'alternate-reverse' }} d="M-120 840 C 160 790, 420 890, 700 840 S 1100 790, 1340 850 S 1500 840, 1600 826 V900 H-120 Z" fill="#2A7F8E" opacity="0.12" />
        </Canvas>
      </Layer>
    </>
  )
}

/* ---------- 5. Trips: golden-hour countryside, hills, paddy fields, a bike with live-location rings ---------- */
function TripsScene() {
  const u = useUid()
  return (
    <>
      <Layer d={5}>
        <Canvas>
          <defs>
            <linearGradient id={`${u}s`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#DCE7F6" /><stop offset="0.6" stopColor="#F4EFEA" /><stop offset="1" stopColor="#FFE9CB" /></linearGradient>
            <radialGradient id={`${u}g`}><stop offset="0" stopColor="#FFD59A" stopOpacity="0.95" /><stop offset="1" stopColor="#FFD59A" stopOpacity="0" /></radialGradient>
          </defs>
          <rect width="1440" height="900" fill={url(`${u}s`)} />
          <circle cx="330" cy="560" r="330" fill={url(`${u}g`)} />
          <circle cx="330" cy="560" r="82" fill="#FFCB85" opacity="0.95" />
          <Cloud x={640} y={160} s={1.3} dur={85} /><Cloud x={1130} y={260} s={1} o={0.75} dur={100} delay={-35} /><Cloud x={160} y={250} s={0.8} o={0.7} dur={75} delay={-15} />
          <Birds x={900} y={150} s={1.1} />
        </Canvas>
      </Layer>
      <Layer d={12}>
        <Canvas lift={56}>
          <path d="M0 650 C 200 560, 380 610, 580 575 S 920 520, 1120 575 S 1360 610, 1440 570 V900 H0 Z" fill="#CFE6D6" />
        </Canvas>
      </Layer>
      <Layer d={20}>
        <Canvas lift={56}>
          <path d="M0 712 C 240 640, 430 700, 700 655 S 1110 615, 1440 690 V900 H0 Z" fill="#BEDBC8" />
          <Palm x={220} y={700} s={1} leaf="#9CCDB0" trunk="#86A897" /><Palm x={330} y={706} s={0.8} leaf="#9CCDB0" trunk="#86A897" /><Palm x={1090} y={654} s={0.9} leaf="#9CCDB0" trunk="#86A897" />
        </Canvas>
      </Layer>
      <Layer d={32}>
        <Canvas lift={56}>
          <defs>
            <pattern id={`${u}p`} width="48" height="12" patternUnits="userSpaceOnUse"><rect width="48" height="6" fill="#B2D6BF" /><rect y="6" width="48" height="6" fill="#B9DAC5" /></pattern>
          </defs>
          <rect x="0" y="742" width="1440" height="300" fill="#B5D8C1" />
          <rect x="0" y="742" width="1440" height="300" fill={url(`${u}p`)} opacity="0.7" />
          <Tree x={140} y={806} s={0.8} leaf="#A7D2B8" /><Tree x={760} y={806} s={0.7} leaf="#A7D2B8" /><Palm x={1240} y={806} s={1.1} leaf="#9CCDB0" trunk="#86A897" />
          <Road y={800} h={68} />
          <rect x="0" y="868" width="1440" height="140" fill="#C5D8C9" />
          <g transform="translate(0 731) scale(1.2)">
            <g className="pb-ride">
              <circle className="pb-pulse" cx="100" cy="64" r="64" fill="none" stroke="#2A7F8E" strokeWidth="3" />
              <circle className="pb-pulse" cx="100" cy="64" r="64" fill="none" stroke="#2A7F8E" strokeWidth="3" style={{ animationDelay: '1.4s' }} />
              <Bike className="pb-bob" beam />
            </g>
          </g>
        </Canvas>
      </Layer>
    </>
  )
}

/* ---------- 6. Calm: dashboard, profile, verification, notifications... quiet shapes that never fight the content ---------- */
function CalmScene() {
  const u = useUid()
  return (
    <>
      <Layer d={5}>
        <Canvas>
          <defs>
            <linearGradient id={`${u}s`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#EAF2F8" /><stop offset="1" stopColor="#F6FAFC" /></linearGradient>
            <pattern id={`${u}d`} width="30" height="30" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r="1.6" fill="#BFD0E0" /></pattern>
          </defs>
          <rect width="1440" height="900" fill={url(`${u}s`)} />
          <rect width="1440" height="900" fill={url(`${u}d`)} opacity="0.55" />
        </Canvas>
      </Layer>
      <Layer d={14}>
        <Canvas>
          <g fill="none" stroke="#2A7F8E">
            <circle cx="1180" cy="330" r="250" strokeWidth="2" opacity="0.12" /><circle cx="1180" cy="330" r="340" strokeWidth="2" opacity="0.08" /><circle cx="1180" cy="330" r="430" strokeWidth="2" opacity="0.05" />
            <path d="M1180 190 L1300 236 V338 C1300 406 1244 450 1180 474 C1116 450 1060 406 1060 338 V236 Z" strokeWidth="9" fill="#2A7F8E" fillOpacity="0.05" opacity="0.2" />
            <path d="M1124 330 L1166 374 L1240 290" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" opacity="0.22" />
          </g>
        </Canvas>
      </Layer>
      <Layer d={24}>
        <Canvas>
          <Icon name="pin" x={90} y={170} s={1.5} o={0.2} /><Icon name="bell" x={1360} y={110} s={1.4} o={0.2} delay={-3} />
          <Icon name="bike" x={110} y={520} s={1.7} o={0.18} delay={-6} /><Icon name="wallet" x={1340} y={640} s={1.4} o={0.18} delay={-9} />
          <Icon name="check" x={220} y={800} s={1.3} o={0.18} delay={-4} /><Icon name="shield" x={1230} y={820} s={1.3} o={0.16} delay={-7} />
        </Canvas>
      </Layer>
      <Layer d={30}>
        <Canvas>
          <path d="M-100 850 C 160 790, 420 880, 700 830 S 1120 780, 1380 850 S 1500 850, 1600 830 V900 H-100 Z" fill="#2A7F8E" opacity="0.1" />
        </Canvas>
      </Layer>
    </>
  )
}

/* ---------- 7. Admin: neutral blueprint grid, no motion ---------- */
function AdminScene() {
  const u = useUid()
  return (
    <Layer d={4}>
      <Canvas>
        <defs>
          <linearGradient id={`${u}s`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#F3F6FA" /><stop offset="1" stopColor="#E9EFF5" /></linearGradient>
          <pattern id={`${u}g`} width="64" height="64" patternUnits="userSpaceOnUse"><path d="M64 0 H0 V64" fill="none" stroke="#D5DFEA" strokeWidth="1.6" /></pattern>
        </defs>
        <rect width="1440" height="900" fill={url(`${u}s`)} />
        <rect width="1440" height="900" fill={url(`${u}g`)} />
        <g fill="none" stroke="#1F3A5F" opacity="0.06" strokeWidth="2"><circle cx="1240" cy="220" r="200" /><circle cx="1240" cy="220" r="290" /><circle cx="200" cy="760" r="160" /><circle cx="200" cy="760" r="240" /></g>
      </Canvas>
    </Layer>
  )
}

export const SCENES = { hero: HeroScene, auth: AuthScene, routes: RoutesScene, payments: PaymentsScene, trips: TripsScene, calm: CalmScene, admin: AdminScene }

/* ---------- The picture inside the landing-page hero banner (night city, glowing windows, a bike with headlight) ---------- */
export function HeroArt({ className = '' }) {
  const u = useUid()
  return (
    <svg className={className} viewBox="0 0 640 360" preserveAspectRatio="xMaxYMax meet" aria-hidden="true" focusable="false">
      <defs>
        <Windows id={`${u}w`} color="#FFE7A8" opacity={0.75} />
        <radialGradient id={`${u}m`}><stop offset="0" stopColor="#FFE2B8" stopOpacity="0.9" /><stop offset="1" stopColor="#FFE2B8" stopOpacity="0" /></radialGradient>
      </defs>
      <circle cx="470" cy="118" r="120" fill={url(`${u}m`)} />
      <circle cx="470" cy="118" r="38" fill="#FFE2B8" />
      {[[90, 40], [180, 90], [300, 30], [380, 70], [560, 50], [610, 110], [250, 140]].map(([x, y], i) => <circle key={i} className="pb-twinkle" cx={x} cy={y} r="1.8" fill="#fff" style={{ animationDelay: `${i * 0.5}s` }} />)}
      <Skyline y={300} fill="#2F5080" seed={5} min={50} max={150} wmin={22} wmax={48} from={0} to={660} win={`${u}w`} />
      <Skyline y={318} fill="#26426B" seed={9} min={30} max={100} wmin={26} wmax={56} from={-10} to={660} win={`${u}w`} />
      <Mosque x={330} y={318} s={0.55} fill="#1E3860" />
      <path d="M120 200 C 240 70, 420 70, 540 190" stroke="#7DD3E0" strokeWidth="2.4" fill="none" strokeLinecap="round" strokeDasharray="7 9" opacity="0.85" className="pb-dash" />
      <g transform="translate(120 200) scale(0.6)"><Pin x={0} y={0} color="#F97316" /></g>
      <g transform="translate(540 190) scale(0.6)"><Pin x={0} y={0} color="#2DD4BF" delay={1} /></g>
      <rect x="0" y="318" width="660" height="60" fill="#162B47" />
      <line x1="0" y1="340" x2="660" y2="340" stroke="#8FA6C2" strokeWidth="2.4" strokeDasharray="26 20" className="pb-road" style={{ '--dash': 46 }} opacity="0.8" />
      <g transform="translate(0 297) scale(0.46)"><g className="pb-ride"><Bike className="pb-bob" beam /></g></g>
    </svg>
  )
}
