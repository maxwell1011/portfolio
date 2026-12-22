"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { ShotGroup } from "@/content/projects";
import { ChevronLeft, ChevronRight, Close } from "./icons";

export default function Gallery({ groups }: { groups: ShotGroup[] }) {
  const [tab, setTab] = useState(0);
  const [index, setIndex] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const shots = groups[tab].shots;
  const desktop = groups[tab].device === "desktop";

  const show = (i: number) => {
    setIndex(i);
    dialog.current?.showModal();
  };
  const step = useCallback(
    (d: number) => setIndex((i) => (i === null ? i : (i + d + shots.length) % shots.length)),
    [shots.length],
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!dialog.current?.open) return;
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [step]);

  const current = index !== null ? shots[index] : null;

  return (
    <div>
      {groups.length > 1 && (
        <div role="tablist" aria-label="App" className="mb-6 flex flex-wrap gap-2">
          {groups.map((g, i) => (
            <button
              key={g.name}
              role="tab"
              aria-selected={tab === i}
              onClick={() => setTab(i)}
              className={`rounded-full px-4 py-1.5 text-sm transition ${
                tab === i ? "bg-ink text-bg" : "border border-line text-ink-2 hover:text-ink"
              }`}
            >
              {g.name} <span className="ml-1 font-mono text-[11px] opacity-60">{g.shots.length}</span>
            </button>
          ))}
        </div>
      )}

      <div
        className={
          desktop
            ? "grid gap-6 sm:grid-cols-2"
            : "-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 sm:mx-0 sm:grid sm:grid-cols-3 sm:overflow-visible sm:px-0 lg:grid-cols-4"
        }
      >
        {shots.map((s, i) => (
          <button
            key={s.src}
            type="button"
            onClick={() => show(i)}
            className={`group relative text-left ${desktop ? "" : "w-[58vw] shrink-0 snap-center sm:w-auto"}`}
            aria-label={`Enlarge: ${s.alt}`}
          >
            <div
              className={`relative overflow-hidden border border-line bg-sunk transition duration-300 group-hover:-translate-y-1 group-hover:border-line-strong ${
                desktop ? "aspect-video rounded-xl" : "aspect-[9/20] rounded-2xl"
              }`}
            >
              <Image
                src={s.src}
                alt={s.alt}
                fill
                sizes={desktop ? "(min-width:640px) 50vw, 95vw" : "(min-width:1024px) 22vw, (min-width:640px) 30vw, 58vw"}
                className="object-cover object-top"
              />
            </div>
            <p className="mt-2 line-clamp-2 text-xs text-ink-3">{s.alt}</p>
          </button>
        ))}
      </div>

      <dialog
        ref={dialog}
        onClose={() => setIndex(null)}
        onClick={(e) => e.target === dialog.current && dialog.current?.close()}
        aria-label="Screenshot viewer"
        className="m-auto max-h-none max-w-none bg-transparent p-0 backdrop:bg-black/85 backdrop:backdrop-blur"
      >
        {current && (
          <figure className="flex flex-col items-center gap-3">
            <div className={desktop ? "relative aspect-video w-[92vw] max-w-[1400px]" : "relative h-[82vh] aspect-[9/20]"}>
              <Image src={current.src} alt={current.alt} fill sizes={desktop ? "92vw" : "45vh"} className={`object-contain ${desktop ? "rounded-lg" : "rounded-2xl"}`} />
            </div>
            <figcaption className="max-w-sm text-center text-sm text-white/80">
              {current.alt} <span className="ml-2 font-mono text-xs text-white/50">{(index ?? 0) + 1}/{shots.length}</span>
            </figcaption>
          </figure>
        )}
        <div className="fixed inset-x-0 top-1/2 flex -translate-y-1/2 justify-between px-3 sm:px-8">
          <button onClick={() => step(-1)} aria-label="Previous" className="grid size-11 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20">
            <ChevronLeft />
          </button>
          <button onClick={() => step(1)} aria-label="Next" className="grid size-11 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20">
            <ChevronRight />
          </button>
        </div>
        <button
          onClick={() => dialog.current?.close()}
          aria-label="Close"
          className="fixed right-4 top-4 grid size-11 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20"
        >
          <Close />
        </button>
      </dialog>
    </div>
  );
}
