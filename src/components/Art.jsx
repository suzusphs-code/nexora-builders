// Generated SVG artwork — no external images, so nothing can break on a subpath.
function rng(seed) {
  let h = 2166136261;
  for (const c of String(seed)) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); }
  return () => {
    h += 0x6d2b79f5;
    let t = h;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const P = ['var(--a1)', 'var(--a2)', 'var(--a3)', 'var(--a4)', 'var(--a5)'];

function Blocks({ r }) {
  const cells = [];
  for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) {
    const c = P[Math.floor(r() * 5)], k = Math.floor(r() * 4), X = x * 100, Y = y * 100;
    if (k === 0) cells.push(<rect key={x + '-' + y} x={X} y={Y} width="100" height="100" fill={c} />);
    else if (k === 1) cells.push(<circle key={x + '-' + y} cx={X + 50} cy={Y + 50} r="50" fill={c} />);
    else if (k === 2) cells.push(<path key={x + '-' + y} d={`M${X} ${Y + 100}A100 100 0 0 1 ${X + 100} ${Y}V${Y + 100}Z`} fill={c} />);
    else cells.push(<path key={x + '-' + y} d={`M${X} ${Y + 50}A50 50 0 0 1 ${X + 100} ${Y + 50}Z`} fill={c} transform={`translate(0 ${r() > .5 ? 0 : 50})`} />);
  }
  return <svg viewBox="0 0 400 400" role="img">{cells}</svg>;
}

function Plate({ r }) {
  const n = 4 + Math.floor(r() * 3);
  const items = Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2 + r(), d = 52 + r() * 22;
    return <circle key={i} cx={200 + Math.cos(a) * d} cy={200 + Math.sin(a) * d} r={22 + r() * 18} fill={P[i % 4]} />;
  });
  return (
    <svg viewBox="0 0 400 400" role="img">
      <rect width="400" height="400" fill="var(--a5)" />
      <circle cx="200" cy="200" r="170" fill="var(--a3)" opacity=".9" />
      <circle cx="200" cy="200" r="132" fill="none" stroke="var(--a5)" strokeWidth="3" />
      {items}
      <circle cx="200" cy="200" r="16" fill="var(--a1)" />
    </svg>
  );
}

function Room({ r }) {
  const wall = P[Math.floor(r() * 5)], sofa = P[Math.floor(r() * 5)], wx = 40 + r() * 180;
  return (
    <svg viewBox="0 0 400 300" role="img">
      <rect width="400" height="300" fill={wall} />
      <rect y="218" width="400" height="82" fill="var(--a5)" />
      <rect x={wx} y="40" width="110" height="120" fill="var(--bg)" stroke="var(--fg)" strokeWidth="3" />
      <path d={`M${wx + 55} 40V160M${wx} 100H${wx + 110}`} stroke="var(--fg)" strokeWidth="3" />
      <ellipse cx="200" cy="262" rx="140" ry="20" fill="var(--a3)" opacity=".8" />
      <rect x="90" y="170" width="190" height="62" rx="14" fill={sofa} />
      <rect x="76" y="186" width="30" height="46" rx="12" fill={sofa} />
      <rect x="264" y="186" width="30" height="46" rx="12" fill={sofa} />
      <rect x="130" y="176" width="40" height="30" rx="8" fill="var(--bg)" opacity=".6" />
      <path d="M340 232V110" stroke="var(--fg)" strokeWidth="4" />
      <path d="M318 110h44l-8-30h-28z" fill="var(--a3)" stroke="var(--fg)" strokeWidth="3" />
      <rect x="40" y={190 + r() * 10} width="20" height="40" fill="var(--a4)" />
      <circle cx="50" cy="176" r="18" fill="var(--a1)" />
    </svg>
  );
}

function Pulse({ r }) {
  const left = [0, 1, 2].map((i) => 70 + r() * 50 - i * 12);
  const bg = P[Math.floor(r() * 3)];
  return (
    <svg viewBox="0 0 400 300" role="img">
      <rect width="400" height="300" fill="var(--a4)" />
      {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${-40 + i * 100} 300L${60 + i * 100} 0h50L${i * 100 + 10} 300z`} fill={bg} opacity=".35" />)}
      <rect x="20" y="144" width="360" height="12" fill="var(--a2)" />
      {left.map((h, i) => (
        <g key={i}>
          <rect x={70 + i * 24} y={150 - h / 2} width="18" height={h} fill="var(--a2)" />
          <rect x={312 - i * 24} y={150 - h / 2} width="18" height={h} fill="var(--a2)" />
        </g>
      ))}
      <rect x="64" y="130" width="6" height="40" fill="var(--a1)" />
      <rect x="330" y="130" width="6" height="40" fill="var(--a1)" />
    </svg>
  );
}

function Smile({ r }) {
  const s = 0.9 + r() * 0.2;
  return (
    <svg viewBox="0 0 400 300" role="img">
      <rect width="400" height="300" fill="var(--a2)" />
      <circle cx={60 + r() * 40} cy="60" r="34" fill="var(--a5)" opacity=".7" />
      <circle cx={320 - r() * 40} cy="240" r="48" fill="var(--a3)" opacity=".8" />
      <g transform={`translate(${200 - 200 * s} ${150 - 150 * s}) scale(${s})`}>
        <path d="M200 60c-40-25-90-5-90 45 0 40 15 55 22 100 5 30 20 35 28 10 8-25 12-45 40-45s32 20 40 45c8 25 23 20 28-10 7-45 22-60 22-100 0-50-50-70-90-45z" fill="var(--a5)" stroke="var(--a4)" strokeWidth="5" strokeLinejoin="round" />
        <path d="M140 95c8-14 24-18 36-12" fill="none" stroke="var(--a2)" strokeWidth="7" strokeLinecap="round" />
      </g>
    </svg>
  );
}

const KINDS = { blocks: Blocks, plate: Plate, room: Room, pulse: Pulse, smile: Smile };

export default function Art({ kind = 'blocks', seed = 'x', label = '' }) {
  const K = KINDS[kind] || Blocks;
  return (
    <div className={`art art--${kind}`} aria-label={label || undefined} role={label ? 'img' : undefined} aria-hidden={label ? undefined : true}>
      <K r={rng(seed)} />
    </div>
  );
}
