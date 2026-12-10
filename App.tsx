import { useEffect } from "react";
import { site } from "./data";
import { useRoute } from "./lib/useHash";
import Home from "./pages/Home";
import World from "./pages/World";
import Characters from "./pages/Characters";
import CharacterPage from "./pages/CharacterPage";

const links = [
  { to: "world", label: "Мир" },
  { to: "characters", label: "Персонажи" },
];

export default function App() {
  const route = useRoute();
  const [page, param] = route;

  // свет свечи следует за курсором
  useEffect(() => {
    const move = (e: MouseEvent) => {
      document.documentElement.style.setProperty("--mx", e.clientX + "px");
      document.documentElement.style.setProperty("--my", e.clientY + "px");
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  useEffect(() => {
    document.title = `${site.title} — ${site.subtitle}`;
  }, []);

  return (
    <div className="flex min-h-screen flex-col">
      <div className="grain" />
      <div className="vignette" />
      <div className="candle" />

      <header className="sticky top-0 z-50 border-b border-gold/25 bg-night/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 px-5 py-3">
          <a href="#/" className="display flex items-center gap-2 text-2xl font-bold text-parch hover:text-gold">
            <span className="flicker text-gold">🕯</span>
            {site.title}
          </a>
          <nav className="flex gap-6">
            {links.map((l) => {
              const active = page === l.to || (l.to === "characters" && page === "character");
              return (
                <a
                  key={l.to}
                  href={`#/${l.to}`}
                  className={`display text-lg tracking-widest transition hover:text-gold ${
                    active ? "text-gold underline decoration-gold/60 underline-offset-8" : "text-parch/75"
                  }`}
                >
                  {l.label}
                </a>
              );
            })}
          </nav>
        </div>
      </header>

      <main className="flex-1">
        {page === "world" ? (
          <World />
        ) : page === "characters" ? (
          <Characters />
        ) : page === "character" && param ? (
          <CharacterPage key={param} id={param} />
        ) : (
          <Home />
        )}
      </main>

      <footer className="border-t border-gold/20 py-8 text-center text-sm text-parch/50">
        <div className="divider mx-auto mb-4 max-w-xs">☙ ❧</div>
        <p>
          {site.title} · {site.system}
        </p>
        <p className="hand text-base">Составил: {site.author} · Живёт на Neocities</p>
      </footer>
    </div>
  );
}
