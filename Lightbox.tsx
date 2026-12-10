import { useEffect } from "react";
import type { Character } from "../data";
import Pic from "./Pic";

interface Props {
  char: Character;
  index: number;
  onClose: () => void;
  onChange: (i: number) => void;
}

export default function Lightbox({ char, index, onClose, onChange }: Props) {
  const total = char.gallery.length;
  const item = char.gallery[index];

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onChange((index + 1) % total);
      if (e.key === "ArrowLeft") onChange((index - 1 + total) % total);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [index, total, onClose, onChange]);

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-black/95 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <button
        className="absolute top-4 right-5 text-4xl text-gold hover:text-white"
        onClick={onClose}
        aria-label="Закрыть"
      >
        ×
      </button>
      {total > 1 && (
        <>
          <button
            className="absolute left-3 z-10 px-3 py-6 text-5xl text-gold hover:text-white md:left-8"
            onClick={(e) => {
              e.stopPropagation();
              onChange((index - 1 + total) % total);
            }}
            aria-label="Назад"
          >
            ‹
          </button>
          <button
            className="absolute right-3 z-10 px-3 py-6 text-5xl text-gold hover:text-white md:right-8"
            onClick={(e) => {
              e.stopPropagation();
              onChange((index + 1) % total);
            }}
            aria-label="Вперёд"
          >
            ›
          </button>
        </>
      )}
      <figure className="fadeup max-w-3xl" onClick={(e) => e.stopPropagation()} key={index}>
        <div className="border border-gold/60 bg-[#170b0d] p-3 shadow-2xl">
          {item.src ? (
            <img src={item.src} alt={item.caption} className="max-h-[70vh] w-full object-contain" />
          ) : (
            <Pic
              seed={char.id + index + item.caption}
              hue={char.hue}
              alt={item.caption}
              className="aspect-square w-[min(80vw,60vh)]"
            />
          )}
        </div>
        <figcaption className="hand mt-4 text-center text-2xl text-parch">
          {item.caption}
          <span className="display ml-3 text-sm text-gold/70">
            {index + 1} / {total}
          </span>
        </figcaption>
      </figure>
    </div>
  );
}
