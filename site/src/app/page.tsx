import Image from "next/image";
import Link from "next/link";
import ContactComposer from "@/components/ContactComposer";
import CopyEmail from "@/components/CopyEmail";
import { ArrowDownRight, ArrowRight, ArrowUpRight, Download, LinkedIn, Mail, WhatsApp } from "@/components/icons";
import LocalTime from "@/components/LocalTime";
import BrowserFrame from "@/components/BrowserFrame";
import Mockup from "@/components/Mockup";
import MoreWork from "@/components/MoreWork";
import PhoneFrame from "@/components/PhoneFrame";
import Section from "@/components/Section";
import { caseStudies, featuredStudies, moreWork, websites, type CaseStudy } from "@/content/projects";
import { contact, education, experience, profile, services, skills, stats, whatsappLink } from "@/content/site";

export default function Home() {
  const [lead, ...rest] = featuredStudies;
  const radi = caseStudies.find((c) => c.slug === "radi-app")!;
  return (
    <>
      <Hero />
      <Stats />
      <ClientMarquee />

      <Section
        id="work"
        index="01"
        label="Selected work"
        title={
          <>
            Systems people use <em className="text-accent-ink">every day</em>
          </>
        }
        intro="Four case studies across banking, retail, campus life and healthcare. Each one says what the problem was, what I did, and what happened."
      >
        <div className="space-y-6">
          <LeadCard study={lead} />
          <div className="grid gap-6 md:grid-cols-3">
            {rest.map((s, i) => (
              <StudyCard key={s.slug} study={s} delay={i * 80} />
            ))}
          </div>
          <WideCard study={radi} />
        </div>

        <div className="mt-24 grid gap-10 md:grid-cols-[200px_1fr]">
          <h3 className="eyebrow reveal pt-2">More work</h3>
          <div className="reveal">
            <MoreWork items={moreWork} />
          </div>
        </div>

        <div className="mt-20 grid gap-10 md:grid-cols-[200px_1fr]">
          <h3 className="eyebrow reveal pt-2">Client websites</h3>
          <ul className="reveal grid grid-cols-2 gap-3">
            {websites.map((w) => (
              <li key={w.href}>
                <a
                  href={w.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="card group flex h-full items-start justify-between gap-3 p-4 transition hover:-translate-y-0.5 hover:border-line-strong"
                >
                  <span>
                    <span className="block text-sm font-medium">{w.name}</span>
                    <span className="mt-0.5 block text-xs text-ink-3">{w.what}</span>
                  </span>
                  <ArrowUpRight className="shrink-0 text-ink-3 transition group-hover:text-accent-ink" width={16} height={16} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <About />
      <Experience />
      <Skills />
      <Contact />
    </>
  );
}

/* ---------------- Hero ---------------- */

function Hero() {
  const ib = caseStudies[0].gallery![0].shots[0];
  const radiHome = caseStudies.find((c) => c.slug === "radi-app")!.gallery![0].shots[0];
  return (
    <section className="relative overflow-hidden pt-28 sm:pt-36">
      <div aria-hidden className="paper pointer-events-none absolute inset-0 -z-10" />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 -z-10 h-[520px] w-[820px] -translate-x-1/2 rounded-full blur-3xl"
        style={{ background: "radial-gradient(closest-side, var(--glow), transparent)" }}
      />
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 pb-16 sm:px-8 lg:grid-cols-[1.25fr_1fr] lg:pb-24">
        <div>
          <div className="reveal mb-8 inline-flex items-center gap-2.5 rounded-full border border-line bg-elev/70 py-1.5 pl-2 pr-4 text-xs text-ink-2 backdrop-blur">
            <span className="live-dot size-2 rounded-full bg-[#3dd68c]" />
            Available for new projects
            <span className="hidden text-ink-3 sm:inline">·</span>
            <LocalTime className="hidden font-mono text-ink-3 sm:inline" />
          </div>

          <p className="reveal mb-3 text-lg text-ink-2" style={{ "--d": "60ms" } as React.CSSProperties}>
            {profile.name}
          </p>
          <h1 className="reveal display text-[3.4rem] sm:text-7xl lg:text-[5.6rem]" style={{ "--d": "120ms" } as React.CSSProperties}>
            Full-stack
            <br />
            Software Engineer
          </h1>
          <p className="reveal mt-4 font-display text-2xl italic text-accent-ink sm:text-3xl" style={{ "--d": "180ms" } as React.CSSProperties}>
            mobile, web and payment systems
          </p>

          <p className="reveal mt-7 max-w-xl text-[17px] leading-relaxed text-ink-2" style={{ "--d": "240ms" } as React.CSSProperties}>
            {profile.intro}
          </p>

          <ul className="reveal mt-6 flex flex-wrap gap-2" aria-label="Core stack" style={{ "--d": "300ms" } as React.CSSProperties}>
            {profile.coreStack.map((s) => (
              <li key={s} className="chip">
                {s}
              </li>
            ))}
          </ul>

          <div className="reveal mt-9 flex flex-wrap items-center gap-3" style={{ "--d": "360ms" } as React.CSSProperties}>
            <Link
              href="#work"
              className="group inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-semibold text-on-accent transition hover:shadow-[0_0_0_6px_var(--glow)]"
            >
              See my work <ArrowDownRight className="transition group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </Link>
            <Link
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-line-strong px-6 py-3.5 text-sm font-medium transition hover:bg-sunk"
            >
              Contact me
            </Link>
            <a
              href={profile.cv}
              download
              className="inline-flex items-center gap-2 px-3 py-3.5 text-sm text-ink-2 transition hover:text-ink"
            >
              <Download width={16} height={16} /> Download CV
            </a>
          </div>
        </div>

        {/* Visual: two real app screens and the portrait */}
        <div className="reveal relative mx-auto h-[440px] w-full max-w-[440px] sm:h-[520px]" style={{ "--d": "200ms" } as React.CSSProperties}>
          <div className="float absolute left-[6%] top-6 w-[42%] sm:w-[44%]" style={{ "--r": "-6deg" } as React.CSSProperties}>
            <PhoneFrame shot={ib} priority sizes="200px" />
          </div>
          <div className="float absolute right-[4%] top-0 w-[42%] sm:w-[44%]" style={{ "--r": "5deg", animationDelay: "-3s" } as React.CSSProperties}>
            <PhoneFrame shot={radiHome} priority sizes="200px" />
          </div>
          <div className="card absolute bottom-2 left-1/2 flex w-[260px] -translate-x-1/2 items-center gap-3 p-3 shadow-xl">
            <Image
              src={profile.photo}
              alt={`Portrait of ${profile.name}`}
              width={56}
              height={56}
              priority
              className="size-14 rounded-xl object-cover"
            />
            <div className="min-w-0">
              <p className="text-sm font-medium">{profile.name}</p>
              <p className="truncate text-xs text-ink-3">{profile.location} · BSc IT, UCC</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Stats() {
  return (
    <section aria-label="Highlights" className="border-y border-line">
      <ul className="mx-auto grid max-w-6xl grid-cols-2 gap-px bg-line lg:grid-cols-4">
        {stats.map((s, i) => (
          <li key={s.label} className="bg-bg px-5 py-8 sm:px-8">
            <div className="reveal" style={{ "--d": `${i * 70}ms` } as React.CSSProperties}>
              <p className="display text-5xl sm:text-6xl">{s.value}</p>
              <p className="mt-2 max-w-[22ch] text-sm text-ink-2">{s.label}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

function ClientMarquee() {
  const names = [
    "Sikasoft", "Kenco", "Independent Microfinance", "Startup Co-operative", "AgyeduKay Enterprise",
    "Joshmed Laboratory", "Unibay", "Piyata", "Radicorp", "Duapa Werkspace", "Zemina Venture Studio",
    "Future-Link Services", "Joshmat Enterprise", "Nova Space Studio",
  ];
  return (
    <div className="relative overflow-hidden py-6" aria-label="Organisations I have built for">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-bg to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-bg to-transparent" />
      <ul className="marquee flex w-max gap-10">
        {[...names, ...names].map((n, i) => (
          <li key={i} aria-hidden={i >= names.length} className="flex items-center gap-10 whitespace-nowrap text-sm text-ink-3">
            {n}
            <span className="size-1 rounded-full bg-line-strong" />
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ---------------- Work cards ---------------- */

function Tag({ children }: { children: React.ReactNode }) {
  return <span className="rounded-full border border-line px-2.5 py-0.5 text-[11px] text-ink-2">{children}</span>;
}

function Status({ study }: { study: CaseStudy }) {
  const live = study.status === "Live" || study.status === "In production";
  return (
    <span className="inline-flex items-center gap-1.5 text-xs text-ink-2">
      <span className={`size-1.5 rounded-full ${live ? "bg-[#3dd68c]" : "bg-[#f5b942]"}`} />
      {study.status}
    </span>
  );
}

function LeadCard({ study }: { study: CaseStudy }) {
  const shots = study.gallery!;
  const picks = [shots[0].shots[0], shots[0].shots[1], shots[2].shots[1]];
  return (
    <Link
      href={`/work/${study.slug}/`}
      className="card reveal group relative grid overflow-hidden transition hover:border-line-strong lg:grid-cols-[1fr_1.1fr]"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -right-20 -top-20 size-96 rounded-full opacity-25 blur-3xl transition group-hover:opacity-40"
        style={{ background: study.tint }}
      />
      <div className="relative flex flex-col p-7 sm:p-10">
        <div className="mb-8 flex items-center justify-between">
          <span className="eyebrow">01 · {study.kicker}</span>
          <Status study={study} />
        </div>
        <h3 className="display text-5xl sm:text-6xl">{study.name}</h3>
        <p className="mt-5 max-w-md text-[17px] leading-relaxed text-ink-2">{study.summary}</p>
        <div className="mt-6 flex flex-wrap gap-2">
          {study.stack.map((t) => (
            <Tag key={t}>{t}</Tag>
          ))}
        </div>
        <div className="mt-auto flex items-end justify-between gap-6 pt-10">
          <div>
            <p className="display text-6xl" style={{ color: study.tint }}>
              {study.metric.value}
            </p>
            <p className="mt-1 text-sm text-ink-2">{study.metric.label}</p>
          </div>
          <span className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-medium text-bg transition group-hover:gap-3">
            Read case study <ArrowRight width={16} height={16} />
          </span>
        </div>
      </div>
      <div className="relative flex items-end justify-center gap-3 overflow-hidden px-6 pt-4 sm:gap-5 sm:pt-10">
        {picks.map((s, i) => (
          <div
            key={s.src}
            className={`w-[30%] max-w-[190px] transition duration-500 ${i === 1 ? "translate-y-0 group-hover:-translate-y-3" : "translate-y-12 group-hover:translate-y-8"}`}
          >
            <PhoneFrame shot={s} sizes="190px" className="rounded-b-none border-b-0" />
          </div>
        ))}
      </div>
    </Link>
  );
}

function StudyCard({ study, delay }: { study: CaseStudy; delay: number }) {
  const shot = study.gallery?.[0]?.device === "desktop" ? study.gallery[0].shots[0] : null;
  return (
    <Link
      href={`/work/${study.slug}/`}
      className="card reveal group flex flex-col overflow-hidden transition hover:-translate-y-1 hover:border-line-strong"
      style={{ "--d": `${delay}ms` } as React.CSSProperties}
    >
      <div className="relative flex h-64 items-center justify-center overflow-hidden bg-sunk px-5 pt-6">
        <div aria-hidden className="absolute inset-0 opacity-20" style={{ background: `radial-gradient(circle at 50% 120%, ${study.tint}, transparent 70%)` }} />
        <div
          className={`relative transition duration-500 group-hover:scale-[1.03] ${
            shot ? "w-[115%] translate-x-[7%] translate-y-10" : study.mockup === "campus" ? "translate-y-16 scale-90" : "w-full translate-y-6"
          }`}
        >
          {shot ? (
            <BrowserFrame shot={shot} sizes="(min-width: 768px) 420px, 95vw" />
          ) : (
            study.mockup && <Mockup kind={study.mockup} tint={study.tint} />
          )}
        </div>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="mb-4 flex items-center justify-between">
          <span className="eyebrow">{study.kicker}</span>
          <Status study={study} />
        </div>
        <h3 className="text-2xl font-medium tracking-tight">{study.name}</h3>
        <p className="mt-2 text-sm leading-relaxed text-ink-2">{study.summary}</p>
        <div className="mt-auto flex items-end justify-between pt-6">
          <div>
            <p className="display text-4xl" style={{ color: study.tint }}>
              {study.metric.value}
            </p>
            <p className="text-xs text-ink-3">{study.metric.label}</p>
          </div>
          <span className="grid size-10 place-items-center rounded-full border border-line transition group-hover:border-transparent group-hover:bg-accent group-hover:text-on-accent">
            <ArrowRight width={16} height={16} />
          </span>
        </div>
      </div>
    </Link>
  );
}

function WideCard({ study }: { study: CaseStudy }) {
  const shots = study.gallery![0].shots.slice(0, 4);
  return (
    <Link
      href={`/work/${study.slug}/`}
      className="card reveal group grid items-center gap-8 overflow-hidden p-7 transition hover:border-line-strong sm:p-10 lg:grid-cols-[1fr_1.4fr]"
    >
      <div>
        <div className="mb-5 flex items-center gap-4">
          <span className="eyebrow">In development · {study.kicker}</span>
          <Status study={study} />
        </div>
        <h3 className="display text-5xl">{study.name}</h3>
        <p className="mt-4 max-w-md leading-relaxed text-ink-2">{study.summary}</p>
        <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-accent-ink transition group-hover:gap-3">
          See the screens <ArrowRight width={16} height={16} />
        </span>
      </div>
      <div className="grid grid-cols-4 gap-3">
        {shots.map((s, i) => (
          <div key={s.src} className={`transition duration-500 ${i % 2 ? "translate-y-6 group-hover:translate-y-3" : "group-hover:-translate-y-2"}`}>
            <PhoneFrame shot={s} sizes="150px" className="rounded-[1.1rem] border-4" />
          </div>
        ))}
      </div>
    </Link>
  );
}

/* ---------------- About / Experience / Skills ---------------- */

function About() {
  return (
    <Section id="about" index="02" label="About" title={<>Design to launch, <em className="text-accent-ink">one person</em> who sees it through</>}>
      <div className="grid gap-12 md:grid-cols-[200px_1fr]">
        <div className="reveal hidden md:block">
          <Image src={profile.photo} alt={`Portrait of ${profile.name}`} width={200} height={200} className="w-full rounded-2xl object-cover" />
        </div>
        <div>
          <div className="reveal max-w-3xl space-y-5 text-lg leading-relaxed text-ink-2">
            {profile.about.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <h3 className="eyebrow reveal mb-5 mt-14">What I can do for you</h3>
          <ul className="grid gap-4 sm:grid-cols-2">
            {services.map((s, i) => (
              <li key={s.title} className="card reveal p-6" style={{ "--d": `${i * 60}ms` } as React.CSSProperties}>
                <span className="font-mono text-xs text-accent-ink">0{i + 1}</span>
                <h4 className="mt-3 text-xl font-medium tracking-tight">{s.title}</h4>
                <p className="mt-2 text-sm leading-relaxed text-ink-2">{s.body}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {s.tools.map((t) => (
                    <Tag key={t}>{t}</Tag>
                  ))}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}

function Experience() {
  return (
    <Section id="experience" index="03" label="Experience" title="Where I've worked">
      <div className="grid gap-12 md:grid-cols-[200px_1fr]">
        <div className="reveal hidden md:block" />
        <div>
          <ol className="border-t border-line">
            {experience.map((r, i) => (
              <li
                key={r.company}
                className="reveal group grid gap-1 border-b border-line py-6 sm:grid-cols-[1fr_2fr_auto] sm:items-baseline sm:gap-8"
                style={{ "--d": `${i * 50}ms` } as React.CSSProperties}
              >
                <div>
                  <p className="font-medium">{r.company}</p>
                  <p className="text-sm text-ink-3">{r.role}</p>
                </div>
                <p className="text-sm leading-relaxed text-ink-2">{r.summary}</p>
                <p className="font-mono text-xs text-ink-3 sm:text-right">{r.period}</p>
              </li>
            ))}
          </ol>
          <div className="reveal mt-8 flex flex-wrap items-center justify-between gap-4">
            <p className="text-sm text-ink-2">
              <span className="text-ink">{education.degree}</span> · {education.school} · {education.period}
            </p>
            <a href={profile.cv} download className="inline-flex items-center gap-2 text-sm font-medium text-accent-ink">
              <Download width={16} height={16} /> Full CV (PDF)
            </a>
          </div>
        </div>
      </div>
    </Section>
  );
}

function Skills() {
  return (
    <Section
      id="skills"
      index="04"
      label="Skills"
      title="Tools I've shipped with"
      intro="Each one is used in work shown on this page."
    >
      <div className="grid gap-12 md:grid-cols-[200px_1fr]">
        <div className="hidden md:block" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((g, i) => (
            <div
              key={g.name}
              className={`card reveal p-6 ${g.note ? "border-accent-ink/40 sm:col-span-2 lg:col-span-1" : ""}`}
              style={{ "--d": `${i * 60}ms` } as React.CSSProperties}
            >
              <h3 className="mb-4 flex items-center justify-between font-medium">
                {g.name}
                {g.note && <span className="rounded-full bg-accent px-2 py-0.5 text-[10px] font-semibold text-on-accent">NEW</span>}
              </h3>
              <ul className="flex flex-wrap gap-2">
                {g.items.map((s) => (
                  <li key={s} className="chip">
                    {s}
                  </li>
                ))}
              </ul>
              {g.note && <p className="mt-4 text-xs text-ink-3">{g.note}</p>}
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}

/* ---------------- Contact ---------------- */

function Contact() {
  return (
    <Section id="contact" index="05" label="Contact" title={contact.heading} intro={contact.body}>
      <div className="grid gap-12 md:grid-cols-[200px_1fr]">
        <div className="hidden md:block" />
        <div className="grid gap-8 lg:grid-cols-[1fr_1.15fr]">
          <div className="reveal space-y-3">
            <a
              href={`mailto:${contact.email}`}
              className="card group flex items-center gap-4 p-5 transition hover:border-line-strong"
            >
              <span className="grid size-11 place-items-center rounded-xl bg-accent text-on-accent">
                <Mail />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-xs text-ink-3">Email</span>
                <span className="block truncate font-medium">{contact.email}</span>
              </span>
              <ArrowUpRight className="text-ink-3 transition group-hover:text-ink" />
            </a>
            <a
              href={whatsappLink("Hi Maxwell, I found your portfolio and would like to talk about a project.")}
              target="_blank"
              rel="noopener noreferrer"
              className="card group flex items-center gap-4 p-5 transition hover:border-line-strong"
            >
              <span className="grid size-11 place-items-center rounded-xl bg-[#25D366] text-black">
                <WhatsApp />
              </span>
              <span className="flex-1">
                <span className="block text-xs text-ink-3">WhatsApp</span>
                <span className="block font-medium">{contact.whatsappDisplay}</span>
              </span>
              <ArrowUpRight className="text-ink-3 transition group-hover:text-ink" />
            </a>
            <a
              href={contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="card group flex items-center gap-4 p-5 transition hover:border-line-strong"
            >
              <span className="grid size-11 place-items-center rounded-xl bg-[#0A66C2] text-white">
                <LinkedIn />
              </span>
              <span className="flex-1">
                <span className="block text-xs text-ink-3">LinkedIn</span>
                <span className="block font-medium">Maxwell Asiamah</span>
              </span>
              <ArrowUpRight className="text-ink-3 transition group-hover:text-ink" />
            </a>
            <div className="flex flex-wrap items-center gap-3 pt-3">
              <CopyEmail />
              <LocalTime className="font-mono text-xs text-ink-3" />
            </div>
          </div>
          <div className="reveal" style={{ "--d": "100ms" } as React.CSSProperties}>
            <ContactComposer />
          </div>
        </div>
      </div>
    </Section>
  );
}
