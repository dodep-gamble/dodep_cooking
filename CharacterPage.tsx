import { useState } from "react";
import { characters, factions } from "../data";
import Pic from "../components/Pic";
import Lightbox from "../components/Lightbox";
import { statusColor } from "../components/CharCard";

export default function CharacterPage({ id }: { id: string }) {
  const idx = characters.findIndex((c) => c.id === id);
  const c = characters[idx];
  const [open, setOpen] = useState<number | null>(null);

  if (!c) {
    return (
      <div className="px-5 py-32 text-center">
        <h1 className="display text-4xl">Запись не найдена</h1>
        <a href="#/characters" className="btn mt-8">
          К списку персонажей
        </a>
      </div>
    );
  }

  const f = factions.find((x) => x.id === c.faction);
  const prev = characters[(idx - 1 + characters.length) % characters.length];
  const next = characters[(idx + 1) % characters.length];

  const rows = [
    { label: "Раса", value: c.race },
    { label: "Класс", value: c.cls },
    { label: "Мировоззрение", value: c.alignment },
    { label: "Возраст", value: c.age },
    { label: "Фракция", value: f?.name ?? "—" },
    ...c.facts,
  ];

  return (
    <div className="mx-auto max-w-6xl px-5 py-10">
      <a href="#/characters" className="display text-sm tracking-widest text-gold/80 hover:text-gold">
        ← Книга персонажей
      </a>

      <div className="mt-6 grid gap-10 lg:grid-cols-[340px_1fr]">
        {/* ЛЕВАЯ КОЛОНКА */}
        <aside className="space-y-8 lg:sticky lg:top-24 lg:self-start">
          <div className="paper fadeup p-3">
            <Pic
              src={c.portrait}
              seed={c.id}
              hue={c.hue}
              alt={c.name}
              className="aspect-[3/4] w-full border border-gold/40"
            />
            <div className="mt-3 text-center">
              <span className="stamp text-lg" style={{ color: statusColor[c.status] }}>
                {c.status}
              </span>
            </div>
          </div>

          {/* стат-блок */}
          <div className="relative border-y-4 border-gold bg-gradient-to-b from-[#1d0c0e] to-[#0c0607] p-4 text-ink shadow-[0_10px_30px_rgba(0,0,0,.8)]">
            <h3 className="display mb-1 text-2xl font-bold text-blood">{c.name}</h3>
            <p className="mb-2 text-sm italic">
              {c.race}, {c.alignment.toLowerCase()}
            </p>
            <div className="h-[3px] bg-gradient-to-r from-blood to-transparent" />
            <dl className="mt-2 space-y-1.5 text-[0.95rem]">
              {rows.map((r) => (
                <div key={r.label}>
                  <dt className="inline font-bold text-blood">{r.label}. </dt>
                  <dd className="inline">{r.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="flex flex-wrap gap-2">
            {c.tags.map((t) => (
              <span key={t} className="hand border border-gold/40 px-3 py-0.5 text-lg text-gold/90">
                #{t}
              </span>
            ))}
          </div>
        </aside>

        {/* ПРАВАЯ КОЛОНКА */}
        <div className="min-w-0">
          <header className="fadeup">
            <p className="display text-sm tracking-[0.4em] text-gold/80">{f?.name}</p>
            <h1 className="display text-5xl leading-tight font-bold md:text-7xl">{c.name}</h1>
            <p className="hand text-3xl text-gold">{c.title}</p>
          </header>

          <blockquote className="my-8 border-l-4 border-blood bg-black/30 px-6 py-4 text-2xl italic text-parch/90">
            «{c.quote}»
          </blockquote>

          <div className="space-y-8">
            {c.sections.map((s) => (
              <section key={s.title} className="paper p-7 md:p-10">
                <h2 className="display mb-4 text-3xl font-bold text-blood">{s.title}</h2>
                {s.text.map((p, i) => (
                  <p key={i} className={`mb-3 ${i === 0 ? "drop-cap" : ""}`}>
                    {p}
                  </p>
                ))}
              </section>
            ))}
          </div>

          {c.relations.length > 0 && (
            <section className="mt-12">
              <div className="divider mb-6">
                <h2 className="display text-2xl font-bold tracking-widest text-parch">Связи</h2>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                {c.relations.map((r) => {
                  const o = characters.find((x) => x.id === r.id);
                  if (!o) return null;
                  return (
                    <a
                      key={r.id}
                      href={`#/character/${o.id}`}
                      className="group flex items-center gap-4 border border-gold/25 bg-black/30 p-3 transition hover:border-gold hover:bg-gold/10"
                    >
                      <Pic
                        src={o.portrait}
                        seed={o.id}
                        hue={o.hue}
                        alt={o.name}
                        className="h-16 w-16 shrink-0 rounded-full border border-gold/50"
                      />
                      <div>
                        <div className="display text-xl font-bold group-hover:text-gold">{o.name}</div>
                        <div className="hand text-lg leading-tight text-parch/70">{r.note}</div>
                      </div>
                    </a>
                  );
                })}
              </div>
            </section>
          )}

          {/* ГАЛЕРЕЯ */}
          {c.gallery.length > 0 && (
            <section className="mt-14">
              <div className="divider mb-8">
                <h2 className="display text-2xl font-bold tracking-widest text-parch">Галерея</h2>
              </div>
              <div className="grid grid-cols-2 gap-x-6 gap-y-9 md:grid-cols-3">
                {c.gallery.map((g, i) => (
                  <button
                    key={i}
                    onClick={() => setOpen(i)}
                    className="polaroid cursor-zoom-in text-left"
                    style={{ transform: `rotate(${[-2.5, 1.8, -1, 2.6, -1.8, 1.2][i % 6]}deg)` }}
                  >
                    <Pic
                      src={g.src}
                      seed={c.id + i + g.caption}
                      hue={c.hue}
                      alt={g.caption}
                      className="aspect-square w-full grayscale-[0.6] contrast-110"
                    />
                    <p className="hand mt-2 text-center text-lg leading-tight text-ink">{g.caption}</p>
                  </button>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>

      {/* пред / след */}
      <nav className="mt-20 flex items-center justify-between border-t border-gold/25 pt-6">
        <a href={`#/character/${prev.id}`} className="display text-lg text-parch/70 hover:text-gold">
          ← {prev.name}
        </a>
        <a href={`#/character/${next.id}`} className="display text-lg text-parch/70 hover:text-gold">
          {next.name} →
        </a>
      </nav>

      {open !== null && (
        <Lightbox char={c} index={open} onClose={() => setOpen(null)} onChange={setOpen} />
      )}
    </div>
  );
}
