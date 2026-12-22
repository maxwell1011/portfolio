import type { ReactNode } from "react";

export default function Section({
  id,
  index,
  label,
  title,
  intro,
  children,
  className = "",
}: {
  id: string;
  index: string;
  label: string;
  title: ReactNode;
  intro?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28 ${className}`}>
      <div className="reveal mb-12 grid gap-6 md:grid-cols-[200px_1fr]">
        <p className="eyebrow pt-2">
          <span className="text-accent-ink">{index}</span> / {label}
        </p>
        <div className="max-w-3xl">
          <h2 id={`${id}-title`} className="display text-[2.6rem] sm:text-6xl">
            {title}
          </h2>
          {intro && <p className="mt-5 text-lg leading-relaxed text-ink-2">{intro}</p>}
        </div>
      </div>
      {children}
    </section>
  );
}
