import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Gallery from "@/components/Gallery";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "@/components/icons";
import BrowserFrame from "@/components/BrowserFrame";
import Mockup from "@/components/Mockup";
import PhoneFrame from "@/components/PhoneFrame";
import { caseStudies, getStudy } from "@/content/projects";
import { contact, whatsappLink } from "@/content/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const s = getStudy(slug);
  if (!s) return {};
  const firstShot = s.gallery?.[0]?.shots[0];
  return {
    title: `${s.name} case study`,
    description: s.summary,
    alternates: { canonical: `/work/${s.slug}/` },
    openGraph: {
      title: `${s.name} · case study`,
      description: s.summary,
      url: `/work/${s.slug}/`,
      ...(firstShot ? { images: [{ url: firstShot.src, alt: firstShot.alt }] } : {}),
    },
  };
}

export default async function CaseStudyPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const s = getStudy(slug);
  if (!s) notFound();

  const i = caseStudies.findIndex((c) => c.slug === s.slug);
  const next = caseStudies[(i + 1) % caseStudies.length];
  const desktopHero = s.gallery?.[0]?.device === "desktop" ? s.gallery[0].shots[0] : null;
  const heroShots = desktopHero ? [] : (s.gallery?.flatMap((g) => g.shots).slice(0, 3) ?? []);

  const blocks: { label: string; body: React.ReactNode }[] = [
    { label: "Problem", body: <p>{s.problem}</p> },
    { label: "My role", body: <p>{s.role}</p> },
    {
      label: "What I built",
      body: (
        <ul className="space-y-3">
          {s.built.map((b) => (
            <li key={b} className="flex gap-3">
              <span className="mt-2.5 size-1.5 shrink-0 rounded-full" style={{ background: s.tint }} />
              <span>{b}</span>
            </li>
          ))}
        </ul>
      ),
    },
  ];

  return (
    <article>
      {/* Header */}
      <header className="relative overflow-hidden pt-28 sm:pt-32">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-48 right-0 -z-10 size-[600px] rounded-full opacity-25 blur-3xl"
          style={{ background: s.tint }}
        />
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Link href="/#work" className="reveal inline-flex items-center gap-2 text-sm text-ink-2 transition hover:text-ink">
            <ArrowLeft width={16} height={16} /> All work
          </Link>
          <div className="mt-10 grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:items-end">
            <div>
              <p className="eyebrow reveal">{s.kicker} · Case study</p>
              <h1 className="display reveal mt-4 text-[3.2rem] sm:text-7xl lg:text-8xl" style={{ "--d": "60ms" } as React.CSSProperties}>
                {s.name}
              </h1>
              <p className="reveal mt-6 max-w-xl text-xl leading-relaxed text-ink-2" style={{ "--d": "120ms" } as React.CSSProperties}>
                {s.summary}
              </p>
            </div>
            <dl className="reveal grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line text-sm" style={{ "--d": "180ms" } as React.CSSProperties}>
              <Fact label="Result">
                <span className="display text-4xl" style={{ color: s.tint }}>
                  {s.metric.value}
                </span>
                <span className="mt-1 block text-xs text-ink-2">{s.metric.label}</span>
              </Fact>
              <Fact label="Status">{s.status}</Fact>
              <Fact label="Stack" wide>
                <span className="flex flex-wrap gap-1.5">
                  {s.stack.map((t) => (
                    <span key={t} className="chip">
                      {t}
                    </span>
                  ))}
                </span>
              </Fact>
            </dl>
          </div>
        </div>

        {/* Visual */}
        <div className="mx-auto mt-16 max-w-6xl px-5 sm:px-8">
          <div className="reveal relative flex items-end justify-center gap-4 overflow-hidden rounded-3xl border border-line bg-sunk px-6 pt-12 sm:gap-8 sm:pt-16">
            <div aria-hidden className="absolute inset-0 opacity-25" style={{ background: `radial-gradient(ellipse at 50% 110%, ${s.tint}, transparent 65%)` }} />
            {desktopHero ? (
              <div className="relative w-full max-w-4xl translate-y-6">
                <BrowserFrame shot={desktopHero} priority className="rounded-b-none" />
              </div>
            ) : heroShots.length > 0 ? (
              heroShots.map((shot, n) => (
                <div key={shot.src} className={`relative w-[30%] max-w-[230px] ${n === 1 ? "" : "translate-y-10"}`}>
                  <PhoneFrame shot={shot} priority sizes="230px" className="rounded-b-none border-b-0" />
                </div>
              ))
            ) : (
              <div className={`relative w-full ${s.mockup === "campus" ? "max-w-xs translate-y-10" : "max-w-3xl translate-y-6"}`}>
                {s.mockup && <Mockup kind={s.mockup} tint={s.tint} />}
              </div>
            )}
          </div>
          {heroShots.length === 0 && !desktopHero && (
            <p className="mt-3 text-center text-xs text-ink-3">Illustration with invented data. Screenshots with sample data are on the way.</p>
          )}
        </div>
      </header>

      {/* Story */}
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto max-w-3xl space-y-14">
          {blocks.map((b, n) => (
            <section key={b.label} className="reveal grid gap-3 sm:grid-cols-[160px_1fr] sm:gap-10">
              <h2 className="eyebrow pt-1.5">
                <span className="text-accent-ink">0{n + 1}</span> {b.label}
              </h2>
              <div className="text-lg leading-relaxed text-ink-2">{b.body}</div>
            </section>
          ))}

          {s.hardDecision && (
            <section className="reveal relative overflow-hidden rounded-3xl border border-line bg-elev p-7 sm:p-10">
              <div aria-hidden className="absolute inset-y-0 left-0 w-1" style={{ background: s.tint }} />
              <h2 className="eyebrow">
                <span className="text-accent-ink">04</span> The hard decision
              </h2>
              <p className="display mt-4 text-3xl sm:text-4xl">{s.hardDecision.title}</p>
              <p className="mt-5 text-lg leading-relaxed text-ink-2">{s.hardDecision.body}</p>
            </section>
          )}

          <section className="reveal grid gap-3 sm:grid-cols-[160px_1fr] sm:gap-10">
            <h2 className="eyebrow pt-1.5">
              <span className="text-accent-ink">{s.hardDecision ? "05" : "04"}</span> Result
            </h2>
            <div className="space-y-3 text-lg leading-relaxed text-ink">
              {s.result.map((r) => (
                <p key={r}>{r}</p>
              ))}
            </div>
          </section>

          {s.links.length > 0 && (
            <section className="reveal grid gap-3 sm:grid-cols-[160px_1fr] sm:gap-10">
              <h2 className="eyebrow pt-1.5">Links</h2>
              <ul className="flex flex-wrap gap-2">
                {s.links.map((l) => (
                  <li key={l.href}>
                    <a
                      href={l.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-line px-4 py-2 text-sm transition hover:border-line-strong hover:bg-sunk"
                    >
                      {l.label} <ArrowUpRight width={14} height={14} />
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </div>

      {s.gallery && (
        <section aria-labelledby="screens" className="border-t border-line">
          <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
            <div className="reveal mb-10 flex flex-wrap items-end justify-between gap-4">
              <h2 id="screens" className="display text-5xl">
                Screens
              </h2>
              <p className="text-sm text-ink-3">Test data only; client figures are blurred. Click a screen to enlarge.</p>
            </div>
            <div className="reveal">
              <Gallery groups={s.gallery} />
            </div>
          </div>
        </section>
      )}

      {/* Footer CTA + next */}
      <section className="border-t border-line">
        <div className="mx-auto grid max-w-6xl gap-6 px-5 py-16 sm:px-8 md:grid-cols-2">
          <div className="card reveal p-8">
            <p className="eyebrow">Need something like this?</p>
            <p className="display mt-4 text-4xl">{contact.heading}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={`mailto:${contact.email}?subject=${encodeURIComponent(`About ${s.name}`)}`} className="rounded-full bg-accent px-5 py-3 text-sm font-semibold text-on-accent">
                Email me
              </a>
              <a
                href={whatsappLink(`Hi Maxwell, I saw your ${s.name} case study.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-line-strong px-5 py-3 text-sm font-medium"
              >
                WhatsApp
              </a>
            </div>
          </div>
          <Link href={`/work/${next.slug}/`} className="card reveal group flex flex-col justify-between p-8 transition hover:border-line-strong" style={{ "--d": "80ms" } as React.CSSProperties}>
            <p className="eyebrow">Next case study</p>
            <div className="mt-6 flex items-end justify-between gap-4">
              <div>
                <p className="display text-4xl sm:text-5xl">{next.name}</p>
                <p className="mt-2 text-sm text-ink-2">{next.kicker}</p>
              </div>
              <span className="grid size-12 shrink-0 place-items-center rounded-full bg-ink text-bg transition group-hover:translate-x-1">
                <ArrowRight />
              </span>
            </div>
          </Link>
        </div>
      </section>
    </article>
  );
}

function Fact({ label, children, wide }: { label: string; children: React.ReactNode; wide?: boolean }) {
  return (
    <div className={`bg-elev p-5 ${wide ? "col-span-2" : ""}`}>
      <dt className="eyebrow mb-2">{label}</dt>
      <dd className="text-ink">{children}</dd>
    </div>
  );
}
