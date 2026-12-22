// Everything a visitor reads about Maxwell lives here and in projects.ts.
// Figures come from the December 2026 CV. Keep one number per fact, everywhere.

export const SITE_URL = "https://portfolio-85dae.web.app";

export const profile = {
  name: "Maxwell Asiamah",
  title: "Full-stack Software Engineer",
  tagline: "Mobile, web and payment systems",
  location: "Takoradi, Ghana",
  timezone: "Africa/Accra", // UTC+0 all year
  intro:
    "I build mobile, web and payment systems from design to launch. My work includes a banking app live on Google Play for three institutions, and a financial platform used by 70+ institutions in Ghana.",
  coreStack: ["Flutter", "PHP", "Node.js", "Firebase", "MySQL", "SQL Server"],
  about: [
    "I'm a software engineer in Ghana with a BSc in Information Technology from the University of Cape Coast. I lead a team of three at Duapa Werkspace, where we build software for clients. I have also helped train 200+ people in digital skills.",
    "Most of what I build moves money or keeps records that matter: savings and loans, stock and sales, lab results. I work across the whole product: the design in Figma, the Flutter app, the PHP or Node.js backend, the database and the release to the app stores.",
  ],
  photo: "/maxwell.jpg",
  cv: "/Maxwell_Asiamah_CV.pdf",
} as const;

export const contact = {
  email: "maxwellasiamah899@gmail.com",
  // wa.me needs the full international number with no + and no leading zero.
  whatsappNumber: "233556864315",
  whatsappDisplay: "+233 55 686 4315",
  linkedin: "https://www.linkedin.com/in/maxwell-asiamah-a8885019b/",
  github: "https://github.com/maxwell1011",
  x: "https://x.com/m_a_x_z_y",
  heading: "Have an app or system to build or fix?",
  body: "Send me a few lines about it and I'll reply with the first step I would take. I work on UTC time, which overlaps well with the UK and Europe.",
} as const;

export const whatsappLink = (text?: string) =>
  `https://wa.me/${contact.whatsappNumber}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

export const mailtoLink = (subject?: string, body?: string) => {
  const params = new URLSearchParams();
  if (subject) params.set("subject", subject);
  if (body) params.set("body", body);
  const q = params.toString().replace(/\+/g, "%20");
  return `mailto:${contact.email}${q ? `?${q}` : ""}`;
};

export const stats = [
  { value: "70+", label: "financial institutions on the Sikasoft platform" },
  { value: "3", label: "banking apps live on Google Play" },
  { value: "8,000+", label: "transactions through AgyeduKay POS" },
  { value: "200+", label: "people trained in digital skills" },
] as const;

export type Role = {
  company: string;
  role: string;
  period: string;
  summary: string;
};

export const experience: Role[] = [
  {
    company: "Duapa Werkspace",
    role: "Technology and Digital Solutions Manager",
    period: "Mar 2024 – now",
    summary:
      "Lead a team of three building client software; run IT and trained 200+ people across 7 cohorts.",
  },
  {
    company: "Radicorp Group (Radi App)",
    role: "Mobile App Developer",
    period: "Mar 2022 – now",
    summary:
      "Sole engineer of a Ghana Stock Exchange trading app, from Figma to Firebase and Paystack.",
  },
  {
    company: "Piyata",
    role: "Mobile App Developer (Contract)",
    period: "Sep 2023 – Jan 2024",
    summary:
      "Built the customer app in a team, plus Python and MongoDB APIs on Heroku.",
  },
  {
    company: "BookBridge",
    role: "Mobile App Developer",
    period: "Jun – Oct 2023",
    summary: "Integrated the Google Books API and wrote the app's API endpoints.",
  },
  {
    company: "Unibay",
    role: "Mobile App Developer",
    period: "Mar 2021 – 2025",
    summary:
      "Built a campus super-app alone, front end and back end, with Paystack payments.",
  },
];

export const education = {
  degree: "BSc Information Technology",
  school: "University of Cape Coast",
  period: "2018 – 2022",
};

export type SkillGroup = { name: string; items: string[]; note?: string };

// Rule from the review: list a skill only where there is work to point to.
export const skills: SkillGroup[] = [
  {
    name: "Mobile",
    items: ["Flutter", "Dart", "Firebase", "Play Store & App Store releases"],
  },
  {
    name: "Web & backend",
    items: ["PHP", "Node.js", "REST APIs", "JavaScript", "Python", "HTML & CSS", "WordPress"],
  },
  {
    name: "Data",
    items: ["MySQL", "SQL Server", "MongoDB", "Cloud Firestore"],
  },
  {
    name: "Payments & tools",
    items: ["Paystack", "Mobile money flows", "Git & GitHub", "Figma", "Heroku"],
  },
  {
    name: "Modern web",
    items: ["React", "TypeScript", "Next.js", "Tailwind CSS"],
    note: "This site is built with them.",
  },
];

export type Service = { title: string; body: string; tools: string[] };

export const services: Service[] = [
  {
    title: "Mobile apps",
    body: "One Flutter codebase for Android and iOS, taken all the way to an approved store listing.",
    tools: ["Flutter", "Firebase", "Play & App Store"],
  },
  {
    title: "Business systems",
    body: "Inventory, POS, records and reporting dashboards that staff use every day.",
    tools: ["PHP", "Node.js", "MySQL", "SQL Server"],
  },
  {
    title: "Payments and fintech",
    body: "Deposits, withdrawals, airtime, bills and loans, with the checks money needs.",
    tools: ["Paystack", "Mobile money", "Banking APIs"],
  },
  {
    title: "Product design",
    body: "Screens designed in Figma before a line of code, so you see the product early.",
    tools: ["Figma", "Prototypes", "Design systems"],
  },
];

export const nav = [
  { id: "work", label: "Work" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
] as const;
