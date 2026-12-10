import { useMemo, useState } from "react";
import { characters, factions } from "../data";
import CharCard from "../components/CharCard";

export default function Characters() {
  const [q, setQ] = useState("");
  const [faction, setFaction] = useState("all");
  const [status, setStatus] = useState("all");

  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    return characters.filter((c) => {
      if (faction !== "all" && c.faction !== faction) return false;
      if (status !== "all" && c.status !== status) return false;
      if (!s) return true;
      return [c.name, c.title, c.race, c.cls, ...c.tags].join(" ").toLowerCase().includes(s);
    });
  }, [q, faction, status]);

  const chip = (active: boolean) =>
    `display cursor-pointer border px-3 py-1 text-sm tracking-widest transition ${
      active
        ? "border-gold bg-gold text-night"
        : "border-parch/25 text-parch/70 hover:border-gold hover:text-gold"
    }`;

  return (
    <div className="mx-auto max-w-6xl px-5 py-12">
      <header className="mb-10 text-center">
        <h1 className="display text-5xl font-bold md:text-6xl">Книга персонажей</h1>
        <div className="divider mx-auto mt-3 max-w-xs">✦</div>
        <p className="hand mt-3 text-2xl text-parch/70">{characters.length} записей в архиве</p>
      </header>

      <div className="mb-10 space-y-4 border border-gold/20 bg-black/30 p-5">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Поиск по имени, расе, классу, тегу…"
          className="w-full border-b border-gold/40 bg-transparent px-1 py-2 text-xl text-parch placeholder:text-parch/40 focus:border-gold focus:outline-none"
        />
        <div className="flex flex-wrap gap-2">
          <button className={chip(faction === "all")} onClick={() => setFaction("all")}>
            Все фракции
          </button>
          {factions.map((f) => (
            <button key={f.id} className={chip(faction === f.id)} onClick={() => setFaction(f.id)}>
              {f.name}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap gap-2">
          {["all", "жив", "пропал", "мёртв"].map((s) => (
            <button key={s} className={chip(status === s)} onClick={() => setStatus(s)}>
              {s === "all" ? "Любой статус" : s}
            </button>
          ))}
        </div>
      </div>

      {list.length === 0 ? (
        <p className="hand py-20 text-center text-3xl text-parch/50">
          В архиве ничего не нашлось…
        </p>
      ) : (
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {list.map((c, i) => (
            <CharCard key={c.id} c={c} i={i} />
          ))}
        </div>
      )}
    </div>
  );
}
