import { useId } from "react";

/**
 * Brand illustration set: pomegranate fruit, cut fruit, flower, leaf sprig,
 * growth-stage icons. Pure SVG, so they stay crisp and weigh almost nothing.
 */

type Props = { className?: string; title?: string; size?: number };

const a11y = (title?: string) => (title ? { role: "img" as const, "aria-label": title } : { "aria-hidden": true as const });

export function PomWhole({ className, title, size }: Props) {
  const id = useId();
  return (
    <svg viewBox="0 0 120 130" className={className} width={size} height={size ? (size * 130) / 120 : undefined} {...a11y(title)}>
      <defs>
        <radialGradient id={`${id}b`} cx="0.36" cy="0.32" r="0.8">
          <stop offset="0" stopColor="#E0697B" />
          <stop offset="0.45" stopColor="#B3243B" />
          <stop offset="1" stopColor="#4C0D1B" />
        </radialGradient>
      </defs>
      <path d="M45 36 47 15l8 11 5-14 5 14 8-11 2 21z" fill="#7A1A2E" />
      <path d="M47 15l8 11 5-14 5 14 8-11" fill="none" stroke="#C9A24A" strokeWidth="1.6" strokeLinejoin="round" />
      <circle cx="60" cy="78" r="47" fill={`url(#${id}b)`} />
      <ellipse cx="41" cy="58" rx="9" ry="16" fill="#fff" opacity="0.22" transform="rotate(-32 41 58)" />
      <ellipse cx="78" cy="104" rx="16" ry="6" fill="#3A0A15" opacity="0.18" />
    </svg>
  );
}

/** Deterministic aril layout for the cut fruit. */
function arils() {
  const rings = [
    { r: 17, n: 6 },
    { r: 31, n: 11 },
    { r: 45, n: 16 },
    { r: 57, n: 21 },
  ];
  const membranes = [0, 72, 144, 216, 288];
  const out: { x: number; y: number; rot: number; s: number }[] = [];
  rings.forEach((ring, ri) => {
    for (let i = 0; i < ring.n; i++) {
      const deg = (360 / ring.n) * i + ri * 9;
      if (membranes.some((m) => Math.abs(((deg - m + 540) % 360) - 180) < 5)) continue;
      const rad = (deg * Math.PI) / 180;
      out.push({ x: 80 + ring.r * Math.cos(rad), y: 80 + ring.r * Math.sin(rad), rot: deg + 90, s: 0.85 + ((i * 7 + ri * 3) % 5) * 0.06 });
    }
  });
  return out;
}
const ARILS = arils();

export function PomCut({ className, title, size }: Props) {
  const id = useId();
  return (
    <svg viewBox="0 0 160 160" className={className} width={size} height={size} {...a11y(title)}>
      <defs>
        <radialGradient id={`${id}a`} cx="0.35" cy="0.3" r="0.75">
          <stop offset="0" stopColor="#F07A8C" />
          <stop offset="0.55" stopColor="#C42A44" />
          <stop offset="1" stopColor="#7A1A2E" />
        </radialGradient>
      </defs>
      <circle cx="80" cy="80" r="76" fill="#5E1222" />
      <circle cx="80" cy="80" r="69" fill="#F6E7D2" />
      <circle cx="80" cy="80" r="69" fill="none" stroke="#E9D3B4" strokeWidth="3" />
      {[0, 72, 144, 216, 288].map((d) => (
        <line key={d} x1="80" y1="80" x2={80 + 66 * Math.cos((d * Math.PI) / 180)} y2={80 + 66 * Math.sin((d * Math.PI) / 180)} stroke="#EBD8BC" strokeWidth="3" strokeLinecap="round" />
      ))}
      {ARILS.map((p, i) => (
        <g key={i} transform={`translate(${p.x.toFixed(1)} ${p.y.toFixed(1)}) rotate(${p.rot.toFixed(0)}) scale(${p.s.toFixed(2)})`}>
          <path d="M0-7C4-7 5.5-2 5.5 1.5 5.5 5 3 7 0 7s-5.5-2-5.5-5.5C-5.5-2-4-7 0-7z" fill={`url(#${id}a)`} />
          <ellipse cx="-1.8" cy="-2.6" rx="1.3" ry="2" fill="#fff" opacity="0.55" />
        </g>
      ))}
      <circle cx="80" cy="80" r="6" fill="#EFDDC2" />
    </svg>
  );
}

export function PomFlower({ className, title, size }: Props) {
  return (
    <svg viewBox="0 0 100 110" className={className} width={size} height={size ? (size * 110) / 100 : undefined} {...a11y(title)}>
      <g fill="#E0452F">
        {[-60, -30, 0, 30, 60].map((r) => (
          <path key={r} d="M50 50C38 40 36 18 50 10 64 18 62 40 50 50z" transform={`rotate(${r} 50 62)`} opacity={r === 0 ? 1 : 0.92} />
        ))}
      </g>
      <path d="M50 52C40 46 37 26 50 20 63 26 60 46 50 52z" fill="#F26A45" />
      <path d="M38 62h24l-4 30c-1 6-15 6-16 0z" fill="#B3243B" />
      <path d="M36 62l5-9 4 7 5-9 5 9 4-7 5 9z" fill="#C9A24A" />
      <path d="M50 92v16" stroke="#3A6A45" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

export function PomSprig({ className, size }: Props) {
  return (
    <svg viewBox="0 0 220 60" className={className} width={size} aria-hidden="true">
      <path d="M10 40C60 30 120 30 210 22" fill="none" stroke="#3A6A45" strokeWidth="2.2" strokeLinecap="round" />
      {[
        [40, 36, -30],
        [62, 34, 30],
        [88, 32, -28],
        [112, 31, 32],
        [140, 28, -26],
        [166, 26, 30],
      ].map(([x, y, r]) => (
        <ellipse key={`${x}`} cx={x} cy={y} rx="13" ry="4.2" fill="#3A6A45" transform={`rotate(${r} ${x} ${y}) translate(${r > 0 ? 9 : 9} ${r > 0 ? 3 : -3})`} />
      ))}
      <circle cx="198" cy="34" r="12" fill="#B3243B" />
      <path d="M193 23l2-5 3 3 3-4 2 6" fill="none" stroke="#C9A24A" strokeWidth="1.6" strokeLinejoin="round" />
      <ellipse cx="194" cy="30" rx="3" ry="5" fill="#fff" opacity="0.25" transform="rotate(-30 194 30)" />
    </svg>
  );
}

/** Line icons for the crop timeline (sapling → full bearing). */
const stroke = { fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
export const growthIcons = [
  <svg key="0" viewBox="0 0 24 24" aria-hidden="true" {...stroke}><path d="M12 21v-8" /><path d="M12 13c0-4-3-6-7-6 0 4 3 6 7 6z" /><path d="M12 11c0-3 2-5 6-5 0 3-2 5-6 5z" /><path d="M7 21h10" /></svg>,
  <svg key="1" viewBox="0 0 24 24" aria-hidden="true" {...stroke}><path d="M12 21v-7" /><circle cx="12" cy="9" r="6" /><path d="M9 21h6" /></svg>,
  <svg key="2" viewBox="0 0 24 24" aria-hidden="true" {...stroke}><path d="M12 13c-3-2-3.5-7 0-9 3.5 2 3 7 0 9z" /><path d="M8.5 11.5C6 11 4.5 8.5 5.5 6.5c2.5 0 4 2 4.5 4M15.5 11.5c2.5-.5 4-3 3-5-2.5 0-4 2-4.5 4" /><path d="M9 13h6l-1 5h-4z" /><path d="M12 18v3" /></svg>,
  <svg key="3" viewBox="0 0 24 24" aria-hidden="true" {...stroke}><circle cx="12" cy="14" r="7" /><path d="M9.5 7.5 10 4l2 2 2-2 .5 3.5" /></svg>,
  <svg key="4" viewBox="0 0 24 24" aria-hidden="true" {...stroke}><circle cx="8.5" cy="15" r="5.5" /><circle cx="16.5" cy="12" r="5" /><path d="M7 9.8 7.3 7.5l1.2 1.2 1.2-1.2.3 2.3M15 7.2l.3-2 1.2 1 1.2-1 .3 2" /></svg>,
];
