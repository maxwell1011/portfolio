import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import CommandPalette from "@/components/CommandPalette";
import Footer from "@/components/Footer";
import Nav from "@/components/Nav";
import RevealRoot from "@/components/RevealRoot";
import ScrollProgress from "@/components/ScrollProgress";
import { contact, profile, SITE_URL } from "@/content/site";
import "./globals.css";

const sans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const mono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
const serif = Instrument_Serif({
  variable: "--font-display-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

const title = `${profile.name} | ${profile.title}`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: title, template: `%s | ${profile.name}` },
  description: profile.intro,
  applicationName: profile.name,
  authors: [{ name: profile.name, url: SITE_URL }],
  keywords: [
    "Full-stack Software Engineer",
    "Flutter developer Ghana",
    "PHP developer",
    "Fintech app developer",
    "Paystack integration",
    "Mobile banking app",
    "Maxwell Asiamah",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: profile.name,
    title,
    description: profile.intro,
    locale: "en_GB",
  },
  twitter: { card: "summary_large_image", title, description: profile.intro, creator: "@m_a_x_z_y" },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0c0d0b" },
    { media: "(prefers-color-scheme: light)", color: "#f5f4ee" },
  ],
};

// Runs before paint so the saved theme never flashes.
const themeScript = `document.documentElement.classList.add('js');try{var t=localStorage.getItem('theme');document.documentElement.dataset.theme=t==='light'||t==='dark'?t:'dark'}catch(e){document.documentElement.dataset.theme='dark'}`;

const personLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.title,
  url: SITE_URL,
  image: `${SITE_URL}${profile.photo}`,
  email: `mailto:${contact.email}`,
  address: { "@type": "PostalAddress", addressLocality: "Takoradi", addressCountry: "GH" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "University of Cape Coast" },
  sameAs: [contact.linkedin, contact.github, contact.x],
  knowsAbout: ["Flutter", "PHP", "Node.js", "Firebase", "MySQL", "SQL Server", "Paystack", "React", "TypeScript"],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning className={`${sans.variable} ${mono.variable} ${serif.variable} antialiased`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personLd) }} />
      </head>
      <body className="grain flex min-h-dvh flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-on-accent"
        >
          Skip to content
        </a>
        <ScrollProgress />
        <Nav />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <CommandPalette />
        <RevealRoot />
      </body>
    </html>
  );
}
