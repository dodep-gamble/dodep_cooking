import { useState } from "react";
import { characters, factions, world } from "../data";

export default function World() {
  const tabs = [
    ...world.sections.map((s) => ({ id: s.id, icon: s.icon, title: s.title })),
    { id: "factions", icon: "⚑", title: "Фракции" },
    { id: "timeline", icon: "⌛", title: "Хронология" },
  ];
  const [tab, setTab] = useState("intro");
  const all = [{ id: "intro", icon: "☾", title: "Введение" }, ...tabs];
  const section = world.sections.find((s) => s.id === tab);

  return (
    <div className="mx-auto max-w-6xl px-5 py-12">
      <header className="mb-10 text-center">
        <h1 className="display text-5xl font-bold md:text-6xl">Лор мира</h1>
        <div className="divider mx-auto mt-3 max-w-xs">✦</div>
      </header>

      <div className="grid gap-8 md:grid-cols-[230px_1fr]">
        {/* закладки */}
        <nav className="flex flex-row flex-wrap gap-2 md:flex-col md:gap-1">
          {all.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`display flex cursor-pointer items-center gap-3 border-l-2 px-4 py-2 text-left text-lg tracking-wide transition ${
                tab === t.id
                  ? "border-gold bg-gold/10 text-gold"
                  : "border-parch/15 text-parch/70 hover:border-gold/60 hover:text-parch"
              }`}
            >
              <span className="w-5 text-center">{t.icon}</span>
              {t.title}
            </button>
          ))}
        </nav>

        {/* страница книги */}
        <article key={tab} className="paper fadeup min-h-[28rem] p-8 md:p-12">
          {tab === "intro" && (
            <>
              <h2 className="display mb-5 text-3xl font-bold text-blood">Введение</h2>
              {world.intro.map((p, i) => (
                <p key={i} className={`mb-4 ${i === 0 ? "drop-cap" : ""}`}>
                  {p}
                </p>
              ))}
            </>
          )}

          {section && (
            <>
              <h2 className="display mb-5 text-3xl font-bold text-blood">
                {section.icon} {section.title}
              </h2>
              {section.text.map((p, i) => (
                <p key={i} className={`mb-4 ${i === 0 ? "drop-cap" : ""}`}>
                  {p}
                </p>
              ))}
            </>
          )}

          {tab === "factions" && (
            <>
              <h2 className="display mb-6 text-3xl font-bold text-blood">⚑ Фракции</h2>
              <div className="space-y-6">
                {factions.map((f) => {
                  const members = characters.filter((c) => c.faction === f.id);
                  return (
                    <div
                      key={f.id}
                      className="border-l-4 pl-5"
                      style={{ borderColor: `hsl(${f.hue} 55% 38%)` }}
                    >
                      <h3 className="display text-2xl font-bold">{f.name}</h3>
                      <p className="hand text-xl text-blood">«{f.motto}»</p>
                      <p className="mt-1">{f.desc}</p>
                      {members.length > 0 && (
                        <p className="mt-2 text-sm">
                          <span className="display tracking-widest opacity-70">Члены: </span>
                          {members.map((m, i) => (
                            <span key={m.id}>
                              <a
                                href={`#/character/${m.id}`}
                                className="underline decoration-dotted underline-offset-2 hover:text-blood"
                              >
                                {m.name}
                              </a>
                              {i < members.length - 1 && ", "}
                            </span>
                          ))}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </>
          )}

          {tab === "timeline" && (
            <>
              <h2 className="display mb-6 text-3xl font-bold text-blood">⌛ Хронология</h2>
              <ol className="relative ml-3 border-l-2 border-ink/40 pl-8">
                {world.timeline.map((t) => (
                  <li key={t.year} className="relative mb-7">
                    <span className="absolute top-2 -left-[2.65rem] h-4 w-4 rotate-45 border-2 border-gold bg-night" />
                    <div className="display text-xl font-bold text-blood">{t.year}</div>
                    <p>{t.event}</p>
                  </li>
                ))}
              </ol>
            </>
          )}
        </article>
      </div>
    </div>
  );
}
