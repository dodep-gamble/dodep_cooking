import type { Character } from "../data";
import { factions } from "../data";
import Pic from "./Pic";

export const statusColor: Record<string, string> = {
  жив: "#6fcf7a",
  мёртв: "#ff5258",
  пропал: "#e0a93e",
};

export default function CharCard({ c, i = 0 }: { c: Character; i?: number }) {
  const f = factions.find((x) => x.id === c.faction);
  const tilt = ((i % 3) - 1) * 0.8;
  return (
    <a
      href={`#/character/${c.id}`}
      className="group paper fadeup block p-3 transition-all duration-300 hover:-translate-y-2 hover:!rotate-0 hover:shadow-[0_20px_50px_rgba(216,53,60,0.35)]"
      style={{ transform: `rotate(${tilt}deg)`, animationDelay: `${i * 70}ms` }}
    >
      <div className="relative">
        <Pic
          src={c.portrait}
          seed={c.id}
          hue={c.hue}
          alt={c.name}
          className="aspect-[3/4] w-full border border-gold/40 grayscale-[0.7] contrast-110 transition-all duration-500 group-hover:grayscale-0"
        />
        <span
          className="stamp absolute right-2 bottom-2 bg-night/90 text-sm"
          style={{ color: statusColor[c.status] }}
        >
          {c.status}
        </span>
      </div>
      <div className="px-1 pt-3 pb-1 text-center">
        <h3 className="display text-2xl leading-tight font-bold">{c.name}</h3>
        <p className="hand text-lg text-blood">{c.title}</p>
        <p className="mt-1 text-sm opacity-75">
          {c.race} · {c.cls.split(" (")[0]}
        </p>
        {f && (
          <p className="display mt-2 text-xs tracking-widest opacity-60">
            ✦ {f.name} ✦
          </p>
        )}
      </div>
    </a>
  );
}
