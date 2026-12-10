import { useState } from "react";
import { characters, site, updates, world } from "../data";
import CharCard from "../components/CharCard";

export default function Home() {
  const [rolling, setRolling] = useState(false);
  const [result, setResult] = useState<number | null>(null);

  const roll = () => {
    if (rolling) return;
    setRolling(true);
    setResult(null);
    const n = Math.floor(Math.random() * 20) + 1;
    setTimeout(() => setResult(n), 450);
    setTimeout(() => {
      const c = characters[(n - 1) % characters.length];
      window.location.hash = `#/character/${c.id}`;
      setRolling(false);
    }, 1500);
  };

  return (
    <div>
      {/* HERO */}
      <section className="relative mx-auto max-w-5xl px-5 pt-16 pb-14 text-center md:pt-24">
        <div className="display flicker mb-4 text-sm tracking-[0.5em] text-gold/80">
          {site.system}
        </div>
        <h1
          className="display glitch text-6xl leading-none font-bold text-parch md:text-8xl"
          style={{ textShadow: "0 0 40px rgba(220,40,50,.45), 0 4px 0 rgba(0,0,0,.8)" }}
        >
          {site.title}
        </h1>
        <div className="divider mx-auto my-6 max-w-md text-xl">✦</div>
        <p className="hand text-2xl text-parch/90 md:text-3xl">{site.subtitle}</p>

        <blockquote className="mx-auto mt-10 max-w-xl italic text-parch/70">
          {site.epigraph}
          <footer className="mt-1 text-sm not-italic text-gold/70">{site.epigraphAuthor}</footer>
        </blockquote>

        <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
          <a href="#/world" className="btn">
            Лор мира
          </a>
          <a href="#/characters" className="btn">
            Персонажи
          </a>
        </div>

        {/* d20 */}
        <div className="mt-14 flex flex-col items-center gap-3">
          <button
            onClick={roll}
            aria-label="Бросить d20"
            className="group relative grid h-28 w-28 cursor-pointer place-items-center"
          >
            <svg
              viewBox="0 0 100 100"
              className={`absolute inset-0 text-gold drop-shadow-[0_0_16px_rgba(220,40,50,.6)] transition group-hover:text-parch ${rolling ? "rolling" : ""}`}
            >
              <polygon
                points="50,4 92,28 92,72 50,96 8,72 8,28"
                fill="rgba(20,14,8,.85)"
                stroke="currentColor"
                strokeWidth="2"
              />
              <polygon
                points="50,22 76,62 24,62"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.2"
                opacity=".7"
              />
              <path d="M50 4V22M92 28L76 62M8 28L24 62M50 96V62M92 72L76 62M8 72L24 62" stroke="currentColor" strokeWidth="1" opacity=".6" />
            </svg>
            <span className="display relative text-3xl font-bold text-parch">
              {result ?? "20"}
            </span>
          </button>
          <p className="hand text-lg text-parch/60">
            {rolling ? "Судьба решает…" : "Брось кость — судьба выберет героя"}
          </p>
        </div>
      </section>

      {/* ОБ ЭТОМ МИРЕ */}
      <section className="mx-auto max-w-4xl px-5 py-10">
        <div className="paper p-8 md:p-12">
          <h2 className="display mb-4 text-center text-3xl font-bold text-blood">О мире</h2>
          <p className="drop-cap">{world.intro[0]}</p>
          <div className="mt-6 text-center">
            <a href="#/world" className="display tracking-widest text-blood underline decoration-dotted underline-offset-4 hover:text-parch">
              Читать дальше →
            </a>
          </div>
        </div>
      </section>

      {/* ИЗБРАННЫЕ ПЕРСОНАЖИ */}
      <section className="mx-auto max-w-6xl px-5 py-12">
        <div className="divider mb-10">
          <h2 className="display text-3xl font-bold tracking-widest text-parch">Из архива</h2>
        </div>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {characters.slice(0, 3).map((c, i) => (
            <CharCard key={c.id} c={c} i={i} />
          ))}
        </div>
        <div className="mt-10 text-center">
          <a href="#/characters" className="btn">
            Все персонажи ({characters.length})
          </a>
        </div>
      </section>

      {/* ЖУРНАЛ ОБНОВЛЕНИЙ */}
      <section className="mx-auto max-w-4xl px-5 pb-16">
        <div className="border border-gold/30 bg-black/40 p-5">
          <h3 className="display mb-3 text-lg tracking-widest text-gold">✎ Журнал обновлений</h3>
          <ul className="space-y-1">
            {updates.map((u) => (
              <li key={u.text} className="flex gap-3 text-parch/80">
                <span className="hand w-14 shrink-0 text-lg text-blood">{u.date}</span>
                <span>{u.text}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
