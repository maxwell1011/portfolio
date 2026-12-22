"use client";

import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { caseStudies } from "@/content/projects";
import { contact, mailtoLink, nav, profile, whatsappLink } from "@/content/site";
import { ArrowRight, Search } from "./icons";
import { toggleTheme } from "./ThemeToggle";

type Item = { id: string; group: string; label: string; hint?: string; run: () => void };

export const openPalette = () => window.dispatchEvent(new Event("open-palette"));

export default function CommandPalette() {
  const router = useRouter();
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);

  const close = useCallback(() => dialog.current?.close(), []);
  const open = useCallback(() => {
    setQuery("");
    setActive(0);
    dialog.current?.showModal();
    requestAnimationFrame(() => input.current?.focus());
  }, []);

  const items = useMemo<Item[]>(() => {
    const go = (href: string) => () => router.push(href);
    const ext = (href: string) => () => window.open(href, "_blank", "noopener");
    return [
      ...nav.map((n) => ({ id: `nav-${n.id}`, group: "Go to", label: n.label, run: go(`/#${n.id}`) })),
      ...caseStudies.map((c) => ({
        id: `cs-${c.slug}`,
        group: "Case studies",
        label: c.name,
        hint: c.kicker,
        run: go(`/work/${c.slug}/`),
      })),
      { id: "a-email", group: "Contact", label: "Write an email", hint: contact.email, run: () => (window.location.href = mailtoLink("Project enquiry")) },
      { id: "a-wa", group: "Contact", label: "Message on WhatsApp", hint: contact.whatsappDisplay, run: ext(whatsappLink()) },
      { id: "a-copy", group: "Contact", label: "Copy email address", run: () => navigator.clipboard?.writeText(contact.email) },
      { id: "a-li", group: "Contact", label: "LinkedIn", run: ext(contact.linkedin) },
      { id: "a-gh", group: "Contact", label: "GitHub", run: ext(contact.github) },
      { id: "a-cv", group: "Actions", label: "Download CV (PDF)", run: ext(profile.cv) },
      { id: "a-theme", group: "Actions", label: "Toggle light / dark theme", run: toggleTheme },
    ];
  }, [router]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter((i) => `${i.label} ${i.hint ?? ""} ${i.group}`.toLowerCase().includes(q));
  }, [items, query]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (dialog.current?.open) close();
        else open();
      }
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("open-palette", open);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("open-palette", open);
    };
  }, [open, close]);

  const run = (item: Item | undefined) => {
    if (!item) return;
    close();
    item.run();
  };

  const onListKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => Math.min(a + 1, filtered.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => Math.max(a - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      run(filtered[active]);
    }
  };

  let lastGroup = "";

  return (
    <dialog
      ref={dialog}
      aria-label="Command menu"
      onClick={(e) => e.target === dialog.current && close()}
      className="no-print m-auto mt-[12vh] w-[min(560px,calc(100vw-2rem))] rounded-2xl border border-line-strong bg-elev p-0 text-ink shadow-2xl backdrop:bg-black/50 backdrop:backdrop-blur-sm"
    >
      <div className="flex items-center gap-3 border-b border-line px-4">
        <Search className="text-ink-3" />
        <input
          ref={input}
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setActive(0);
          }}
          onKeyDown={onListKey}
          placeholder="Search pages, projects and actions…"
          aria-label="Search"
          aria-controls="palette-list"
          aria-activedescendant={filtered[active] ? `pi-${filtered[active].id}` : undefined}
          className="h-14 w-full bg-transparent text-[15px] outline-none placeholder:text-ink-3"
        />
        <kbd className="rounded border border-line px-1.5 py-0.5 font-mono text-[10px] text-ink-3">ESC</kbd>
      </div>
      <ul id="palette-list" role="listbox" className="max-h-[50vh] overflow-y-auto p-2">
        {filtered.length === 0 && <li className="px-3 py-6 text-center text-sm text-ink-3">No results</li>}
        {filtered.map((item, i) => {
          const header = item.group !== lastGroup ? item.group : null;
          lastGroup = item.group;
          return (
            <li key={item.id} role="presentation">
              {header && <div className="eyebrow px-3 pb-1 pt-3">{header}</div>}
              <div
                id={`pi-${item.id}`}
                role="option"
                aria-selected={i === active}
                onMouseMove={() => setActive(i)}
                onClick={() => run(item)}
                className={`flex cursor-pointer items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-sm ${
                  i === active ? "bg-sunk text-ink" : "text-ink-2"
                }`}
              >
                <span>{item.label}</span>
                <span className="flex items-center gap-2 text-xs text-ink-3">
                  {item.hint}
                  {i === active && <ArrowRight width={14} height={14} />}
                </span>
              </div>
            </li>
          );
        })}
      </ul>
      <div className="flex items-center justify-between border-t border-line px-4 py-2.5 text-[11px] text-ink-3">
        <span>↑ ↓ to move · Enter to open</span>
        <span>⌘K / Ctrl K</span>
      </div>
    </dialog>
  );
}
