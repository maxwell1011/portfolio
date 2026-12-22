"use client";

import Link from "next/link";
import { useState } from "react";
import type { MoreItem } from "@/content/projects";
import { ArrowRight, ArrowUpRight } from "./icons";

const FILTERS = ["All", "Mobile app", "Web app"] as const;

export default function MoreWork({ items }: { items: MoreItem[] }) {
  const [f, setF] = useState<(typeof FILTERS)[number]>("All");
  const list = f === "All" ? items : items.filter((i) => i.kind === f);
  return (
    <div>
      <div role="group" aria-label="Filter projects" className="mb-4 flex gap-2">
        {FILTERS.map((x) => (
          <button
            key={x}
            onClick={() => setF(x)}
            aria-pressed={f === x}
            className={`rounded-full px-3.5 py-1.5 text-sm transition ${
              f === x ? "bg-ink text-bg" : "border border-line text-ink-2 hover:text-ink"
            }`}
          >
            {x === "All" ? "All" : `${x}s`}
          </button>
        ))}
      </div>
      <ul className="divide-y divide-line border-y border-line">
        {list.map((p) => (
          <li key={p.name} className="grid gap-2 py-5 sm:grid-cols-[1.1fr_2fr_auto] sm:items-center sm:gap-6">
            <div>
              <h4 className="font-medium">{p.name}</h4>
              <p className="font-mono text-[11px] uppercase tracking-wider text-ink-3">{p.kind}</p>
            </div>
            <div className="text-sm text-ink-2">
              {p.blurb}
              {p.note && <span className="ml-2 inline-block rounded-full bg-sunk px-2 py-0.5 text-xs text-ink">{p.note}</span>}
            </div>
            <div className="flex flex-wrap gap-2 sm:justify-end">
              {p.caseStudy && (
                <Link href={`/work/${p.caseStudy}/`} className="inline-flex items-center gap-1 rounded-full bg-accent px-3 py-1 text-xs font-medium text-on-accent">
                  Case study <ArrowRight width={13} height={13} />
                </Link>
              )}
              {p.links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-full border border-line px-3 py-1 text-xs text-ink-2 transition hover:border-line-strong hover:text-ink"
                >
                  {l.label} <ArrowUpRight width={13} height={13} />
                </a>
              ))}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
