import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[70vh] max-w-6xl flex-col items-start justify-center px-5 pt-24 sm:px-8">
      <p className="eyebrow">404</p>
      <h1 className="display mt-4 text-6xl sm:text-8xl">This page isn&apos;t here.</h1>
      <p className="mt-5 text-lg text-ink-2">The link may be old. Everything else is one click away.</p>
      <Link href="/" className="mt-8 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-on-accent">
        Back to the home page
      </Link>
    </section>
  );
}
