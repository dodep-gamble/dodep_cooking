import { useMemo } from "react";

function hash(str: string) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function rng(seed: number) {
  let s = seed || 1;
  return () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

/** Генеративный сигил — заглушка, пока нет настоящей картинки. */
function Sigil({ seed, hue, label }: { seed: string; hue: number; label?: string }) {
  const art = useMemo(() => {
    const r = rng(hash(seed));
    const blobs = Array.from({ length: 6 }, () => ({
      cx: r() * 100,
      cy: r() * 100,
      r: 10 + r() * 35,
      o: 0.05 + r() * 0.12,
      h: hue + (r() - 0.5) * 40,
    }));
    const n = 5 + Math.floor(r() * 4);
    const step = 2 + Math.floor(r() * (n / 2 - 1) || 1);
    const pts = Array.from({ length: n }, (_, i) => {
      const a = (i / n) * Math.PI * 2 - Math.PI / 2;
      return [50 + Math.cos(a) * 26, 50 + Math.sin(a) * 26] as const;
    });
    const lines = pts.map((p, i) => [p, pts[(i + step) % n]] as const);
    const ticks = Array.from({ length: 36 }, (_, i) => {
      const a = (i / 36) * Math.PI * 2;
      const l = i % 3 === 0 ? 4 : 2;
      return [
        50 + Math.cos(a) * 36,
        50 + Math.sin(a) * 36,
        50 + Math.cos(a) * (36 + l),
        50 + Math.sin(a) * (36 + l),
      ] as const;
    });
    return { blobs, lines, ticks, rot: r() * 360 };
  }, [seed, hue]);

  const id = "g" + hash(seed);
  const fg = `hsl(${hue} 80% 62%)`;

  return (
    <svg
      viewBox="0 0 100 100"
      preserveAspectRatio="xMidYMid slice"
      className="h-full w-full"
      role="img"
      aria-label={label}
    >
      <defs>
        <radialGradient id={id} cx="50%" cy="40%" r="75%">
          <stop offset="0%" stopColor={`hsl(${hue} 70% 22%)`} />
          <stop offset="100%" stopColor={`hsl(${hue} 60% 4%)`} />
        </radialGradient>
      </defs>
      <rect width="100" height="100" fill={`url(#${id})`} />
      {art.blobs.map((b, i) => (
        <circle key={i} cx={b.cx} cy={b.cy} r={b.r} fill={`hsl(${b.h} 70% 60%)`} opacity={b.o} />
      ))}
      <g stroke={fg} fill="none" strokeWidth="0.5" opacity="0.8">
        <circle cx="50" cy="50" r="34" />
        <circle cx="50" cy="50" r="28" opacity="0.5" />
        {art.ticks.map((t, i) => (
          <line key={i} x1={t[0]} y1={t[1]} x2={t[2]} y2={t[3]} />
        ))}
        {art.lines.map((l, i) => (
          <line key={i} x1={l[0][0]} y1={l[0][1]} x2={l[1][0]} y2={l[1][1]} />
        ))}
      </g>
      <circle cx="50" cy="50" r="2" fill={fg} />
    </svg>
  );
}

interface PicProps {
  src?: string;
  seed: string;
  hue: number;
  alt: string;
  className?: string;
}

/** Показывает картинку, а если её нет — красивую заглушку. */
export default function Pic({ src, seed, hue, alt, className = "" }: PicProps) {
  // под тему сайта заглушки всегда в красно-чёрной гамме; hue лишь слегка меняет оттенок
  const h = 348 + (((hue % 360) + 360) % 360) / 360 * 26;
  return (
    <div className={`relative overflow-hidden bg-black ${className}`}>
      {src ? (
        <img src={src} alt={alt} loading="lazy" className="h-full w-full object-cover" />
      ) : (
        <Sigil seed={seed} hue={h} label={alt} />
      )}
    </div>
  );
}
