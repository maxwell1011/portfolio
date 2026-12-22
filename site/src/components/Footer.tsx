import Link from "next/link";
import { contact, profile } from "@/content/site";
import LocalTime from "./LocalTime";
import Social from "./Social";

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-12 sm:px-8 md:flex-row md:items-end md:justify-between">
        <div className="space-y-3">
          <Link href="/" className="display text-3xl">
            {profile.name}
          </Link>
          <p className="text-sm text-ink-2">
            {profile.title} · {profile.location}
          </p>
          <p className="text-sm">
            <a className="link-underline text-ink" href={`mailto:${contact.email}`}>
              {contact.email}
            </a>
          </p>
        </div>
        <div className="flex flex-col gap-4 md:items-end">
          <Social />
          <p className="font-mono text-xs text-ink-3">
            <LocalTime /> · © {new Date().getFullYear()} · Built with Next.js, React and TypeScript
          </p>
        </div>
      </div>
    </footer>
  );
}
