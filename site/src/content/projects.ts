export type Shot = { src: string; alt: string };
export type ShotGroup = { name: string; shots: Shot[]; device?: "phone" | "desktop" };
export type LinkItem = { label: string; href: string };

export type Mockup = "dashboard" | "pos" | "lab" | "campus";

export type CaseStudy = {
  slug: string;
  name: string;
  kicker: string;
  summary: string;
  stack: string[];
  /** Accent used for this project's card and page. */
  tint: string;
  metric: { value: string; label: string };
  status: string;
  problem: string;
  role: string;
  built: string[];
  /** The single most important paragraph. Leave undefined until it is real. */
  hardDecision?: { title: string; body: string };
  result: string[];
  links: LinkItem[];
  gallery?: ShotGroup[];
  /** Shown when there are no real screenshots yet. Clearly labelled as an illustration. */
  mockup?: Mockup;
  featured: boolean;
};

const ib = (name: string, alt: string): Shot => ({ src: `/work/internet-banking/${name}.webp`, alt });
const mb = (name: string, alt: string): Shot => ({ src: `/work/mobile-bankers/${name}.webp`, alt });
const fa = (name: string, alt: string): Shot => ({ src: `/work/field-auditing/${name}.webp`, alt });
const ak = (name: string, alt: string): Shot => ({ src: `/work/agyedukay/${name}.webp`, alt });
const jm = (name: string, alt: string): Shot => ({ src: `/work/joshmed/${name}.webp`, alt });
const radi = (name: string, alt: string): Shot => ({ src: `/work/radi/${name}.webp`, alt });

export const caseStudies: CaseStudy[] = [
  {
    slug: "sikasoft-banking",
    name: "Sikasoft Banking Apps",
    kicker: "Fintech · Mobile",
    summary:
      "Internet banking for members, plus field apps for mobile bankers and auditors, on a platform used by 70+ institutions.",
    stack: ["Flutter", "Dart", "Backend APIs", "Payments"],
    tint: "#FF8A1F",
    metric: { value: "4", label: "institutions live on Google Play" },
    status: "Live",
    problem:
      "Customers of credit unions and microfinance institutions needed to manage their accounts from a phone. Their staff needed to collect deposits and audit accounts in the field, away from a branch.",
    role:
      "Sole developer of the design, apps, backend and architecture. The database is shared with the wider Sikasoft platform, which a team builds.",
    built: [
      "Internet Banking: deposits, withdrawals, airtime and data top-ups, bill payments, loan requests, statements and a personal ledger.",
      "Mobile Bankers: agents register customers, open accounts and record deposits on the go, with printed receipts.",
      "Field Auditing: auditors check customer balances against records, then export audited results to the server.",
      "One white-label build that is configured per institution, with its own name, server and data.",
    ],
    // TODO(Maxwell): confirm or rewrite in your own words. Drawn from what the field apps' screens show.
    hardDecision: {
      title: "Making the field apps work without signal",
      body: "Mobile bankers and auditors often work where the network is weak. Instead of depending on a live connection, the field apps download the institution's branches, staff and customers before work starts, record each entry against a working date on the device, and export the day's records to the server in one confirmed step. A sync screen shows exactly what is still waiting to upload, so staff can see nothing has been left behind.",
    },
    result: [
      "Internet Banking is approved and live on Google Play for four institutions: Kenco, Independent Microfinance, Startup Co-operative and Asankranman Microfinance.",
      "The Sikasoft platform is used by 70+ institutions, each serving 5,000 to 40,000 customers.",
    ],
    links: [
      { label: "Kenco on Google Play", href: "https://play.google.com/store/apps/details?id=com.sikasoft.kenco" },
      { label: "Independent Microfinance on Google Play", href: "https://play.google.com/store/apps/details?id=com.sikasoft.independent" },
      { label: "Startup Co-operative on Google Play", href: "https://play.google.com/store/apps/details?id=com.sikasoft.startcoo" },
      { label: "Asankranman Microfinance on Google Play", href: "https://play.google.com/store/apps/details?id=com.sikasoft.asanco" },
      { label: "sikasoftonline.net", href: "https://sikasoftonline.net/" },
    ],
    gallery: [
      {
        name: "Internet Banking",
        shots: [
          ib("home", "Internet Banking home screen with savings balance, quick actions and recent transactions"),
          ib("loan", "Loan request form with loan product, amount, duration and guarantor"),
          ib("topup", "Airtime top-up screen with MTN, Telecel and AT networks"),
          ib("ledger", "Personal ledger with net position, quick actions and business setup"),
          ib("help", "Help centre with searchable questions about deposits, withdrawals and loans"),
          ib("login", "Sign-in screen for Internet Banking"),
        ],
      },
      {
        name: "Mobile Bankers",
        shots: [
          mb("splash", "Mobile Bankers start screen with log in, server configuration and data download"),
          mb("login", "Mobile Bankers sign-in with username, password and working date"),
          mb("register", "Customer registration form used by mobile bankers"),
        ],
      },
      {
        name: "Field Auditing",
        shots: [
          fa("start", "Field Auditing start screen"),
          fa("dashboard", "Auditor dashboard with assigned, pending and synced counts"),
          fa("audit", "Perform field audit form with branch, mobiliser, customer and audit figures"),
          fa("menu", "Auditor menu with audit, export and data download"),
        ],
      },
    ],
    featured: true,
  },
  {
    slug: "agyedukay-pos",
    name: "AgyeduKay Inventory & POS",
    kicker: "Retail · Web",
    summary:
      "A web inventory and point-of-sale system that runs a business's stock, sales, receipts and reports every day.",
    stack: ["PHP", "JavaScript", "MySQL"],
    tint: "#3DD68C",
    metric: { value: "8,000+", label: "transactions and records processed" },
    status: "In production",
    problem:
      "The business tracked stock and sales by hand, so it was hard to know what was in stock, what sold, and how much money came in each day.",
    role: "Built the web application: data model, back end, interface and reports.",
    built: [
      "Point of sale with barcode scanning (USB, Bluetooth or phone camera), held sales, refunds, receipts and invoices.",
      "Stock across several warehouses and shops, with transfers, adjustments, stock takes, low-stock alerts and expiry tracking.",
      "Suppliers: purchase orders, vendor payments and supplier returns.",
      "Financial reports including profit and loss and a balance sheet, plus staff roles and an activity log.",
      "SMS receipts to customers, with a message template the owner can edit.",
      "The same system also runs Joshmat Enterprise.",
    ],
    // TODO(Maxwell): confirm or rewrite in your own words. Drawn from the Company Setup screen.
    hardDecision: {
      title: "Letting cashiers negotiate without losing money",
      body: "In Ghanaian retail, customers expect to bargain, so a fixed price at checkout doesn't match how the shop really sells. I added an optional agreed-price mode that lets the cashier sell below the listed price. To stop large discounts going unnoticed, the owner sets a limit per item: if a sale goes further below the price than that, a six-digit code is texted to the owner's phone, and the sale only completes once the cashier enters it. The shop keeps its flexibility, and the owner keeps control without standing at the till.",
    },
    result: [
      "In daily production use since launch, processing 8,000+ transactions and records in its first 4–5 months.",
    ],
    links: [
      { label: "AgyeduKay (client login)", href: "https://application.agyedukayenterprise.com/" },
      { label: "Joshmat Enterprise (client login)", href: "https://application.joshco.com.gh/" },
    ],
    gallery: [
      {
        name: "AgyeduKay",
        device: "desktop",
        shots: [
          ak("pos", "Point of sale screen with barcode scanner, cart summary, hold sale and checkout"),
          ak("products", "Product list across shop and warehouse; prices and quantities blurred"),
          ak("settings", "Company setup with VAT, agreed-price and price-reduction approval settings"),
          ak("sms", "SMS receipt settings with an editable message template"),
          ak("transfer", "Transfer stock between warehouses and shops"),
          ak("login", "Sign-in page for the AgyeduKay inventory and POS system"),
        ],
      },
    ],
    featured: true,
  },
  {
    slug: "unibay",
    name: "Unibay Super App",
    kicker: "Consumer · Mobile",
    summary:
      "A campus super-app for University of Cape Coast students: order food, buy products and book services from other students.",
    stack: ["Flutter", "Firebase", "Paystack"],
    tint: "#5B8CFF",
    metric: { value: "1,000+", label: "students on the platform" },
    status: "Live",
    problem:
      "Students at the University of Cape Coast had no single place to order food on campus, buy products, or find services offered by other students.",
    role:
      "Sole developer of the front end and back end, implementing the interface from an existing design.",
    built: [
      "Food ordering, a product marketplace and peer-to-peer services in one app.",
      "Firebase for sign-in, storage, Firestore data, remote config and push notifications.",
      "In-app payments through Paystack.",
    ],
    result: [
      "Released on Google Play and the App Store, with 1,000+ students on the platform.",
    ],
    links: [
      { label: "Unibay on Google Play", href: "https://play.google.com/store/apps/details?id=com.unibay.super_app" },
    ],
    mockup: "campus",
    featured: true,
  },
  {
    slug: "joshmed-lab",
    name: "Joshmed Laboratory",
    kicker: "Healthcare · Web",
    summary:
      "Laboratory and diagnostics software for patient records, sample tracking and results reporting.",
    stack: ["PHP", "JavaScript", "MySQL"],
    tint: "#E26DFF",
    metric: { value: "1,000+", label: "tests conducted" },
    status: "In production",
    problem:
      "A diagnostics lab needed to register patients, follow each sample through the lab and send results to referring doctors, while keeping medical records private.",
    role: "Built the web application: records, workflows, access and reports.",
    built: [
      "Patient registration, test requests and payments.",
      "Specimen tracking from collection to result, with quality control and a results-due list.",
      "A catalogue of 88 laboratory tests with prices, parameters and reference ranges.",
      "Lab reports and ultrasound scan reports, with SMS notifications and staff chat.",
    ],
    result: ["Supports 600+ registered patients, 20+ referral doctors and 1,000+ tests conducted."],
    links: [{ label: "Joshmed (client login)", href: "https://joshmed.joshco.com.gh/" }],
    gallery: [
      {
        name: "Joshmed",
        device: "desktop",
        shots: [
          jm("tests", "Test catalogue with 88 laboratory tests; prices blurred"),
          jm("login", "Staff sign-in for the lab management system"),
        ],
      },
    ],
    featured: true,
  },
  {
    slug: "radi-app",
    name: "Radi App",
    kicker: "Fintech · Mobile",
    summary:
      "A Ghana Stock Exchange trading app for buying and selling shares, treasury bills and bonds. Engineered alone, from Figma to backend.",
    stack: ["Flutter", "Firebase", "Paystack", "Figma"],
    tint: "#8B6CFF",
    metric: { value: "1", label: "engineer, design to backend" },
    status: "Pre-launch",
    problem:
      "Buying Ghanaian shares, treasury bills and bonds usually means paperwork and a broker. Radicorp wanted investors to do it from a phone.",
    role: "Sole engineer: UI/UX in Figma, the Flutter app and the Firebase backend.",
    built: [
      "Live share prices and price charts for listed companies, with gainers and losers.",
      "Portfolio view with holdings, asset allocation and pending orders.",
      "Deposits and withdrawals by mobile money through Paystack, and share purchases.",
      "Company financial statements, a help centre and support messaging.",
    ],
    result: ["Built end to end and awaiting launch."],
    links: [
      {
        label: "UI design in Figma",
        href: "https://www.figma.com/file/N7cvsc9ZUcLGwWfdfUPOfS/Untitled?type=design&node-id=0-1&mode=design",
      },
    ],
    gallery: [
      {
        name: "Radi App",
        shots: [
          radi("home", "Radi home screen with available balance, deposit and withdraw, and top gainers"),
          radi("portfolio", "Portfolio value, asset allocation and holdings"),
          radi("stock", "Share price chart for a listed company"),
          radi("shares", "List of Ghana Stock Exchange shares with prices and daily change"),
          radi("buy", "Buy shares screen with current balance and price"),
          radi("deposit", "Deposit by mobile money with MTN, Vodafone and AirtelTigo"),
          radi("help", "Help centre with frequently asked questions"),
          radi("splash", "Radi App splash screen"),
        ],
      },
    ],
    featured: false,
  },
];

export const featuredStudies = caseStudies.filter((c) => c.featured);
export const getStudy = (slug: string) => caseStudies.find((c) => c.slug === slug);

export type MoreItem = {
  name: string;
  kind: "Mobile app" | "Web app";
  blurb: string;
  links: LinkItem[];
  note?: string;
  caseStudy?: string;
};

export const moreWork: MoreItem[] = [
  {
    name: "Radi App",
    kind: "Mobile app",
    blurb: "Ghana Stock Exchange trading app. Sole engineer, design to backend.",
    links: [],
    note: "Pre-launch",
    caseStudy: "radi-app",
  },
  {
    name: "Sikasoft Internet Banking",
    kind: "Mobile app",
    blurb: "Member banking app: deposits, withdrawals, top-ups, bills and loans. Sole developer.",
    links: [
      { label: "Kenco", href: "https://play.google.com/store/apps/details?id=com.sikasoft.kenco" },
      { label: "Independent", href: "https://play.google.com/store/apps/details?id=com.sikasoft.independent" },
      { label: "Startup Co-op", href: "https://play.google.com/store/apps/details?id=com.sikasoft.startcoo" },
      { label: "Asankranman", href: "https://play.google.com/store/apps/details?id=com.sikasoft.asanco" },
    ],
    note: "Live on Google Play for 4 institutions",
    caseStudy: "sikasoft-banking",
  },
  {
    name: "Piyata Beauty",
    kind: "Mobile app",
    blurb:
      "Booking app for beauty professionals. Built the customer app in a team, plus Python and MongoDB APIs.",
    links: [
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.piyata.customer" },
      { label: "App Store", href: "https://apps.apple.com/us/app/piyata/id6471410192" },
    ],
    note: "5.0 ★ from 7 reviews on Google Play",
  },
  {
    name: "Future-Link Console",
    kind: "Web app",
    blurb: "Event management with QR tickets, check-in and live attendance dashboards.",
    links: [{ label: "Visit", href: "http://events.future-linkservices.com/" }],
  },
  {
    name: "Nova Space Studio",
    kind: "Web app",
    blurb: "Studio booking and operations: sessions, bookings and scheduling.",
    links: [{ label: "Client login", href: "https://app.novaspacegh.com/" }],
  },
  {
    name: "Werkspace Lab",
    kind: "Web app",
    blurb: "Internal company platform for staff records, attendance, projects and reports.",
    links: [{ label: "Client login", href: "https://application.werkspacelab.com/" }],
  },
  {
    name: "Zemina Workspace",
    kind: "Web app",
    blurb: "Portal for Zemina Venture Studio staff, ventures, members and mentors.",
    links: [{ label: "Client login", href: "https://zemina.werkspacelab.com/" }],
  },
  {
    name: "Peniel House Ministries",
    kind: "Web app",
    blurb: "Church management: membership, attendance, contributions and events.",
    links: [{ label: "Client login", href: "https://peniel.sikasoftonline.com/" }],
  },
];

export type Website = { name: string; href: string; what: string };

// COMCCCU is left out until its "Lorem ipsum" news section and the
// "Branch Infromation" typo are fixed (review, fix 9).
export const websites: Website[] = [
  { name: "Duapa Werkspace", href: "https://duapawerkspace.com/", what: "Innovation hub" },
  { name: "Harvest Community Haven", href: "https://harvestcommunityhavencic.org/", what: "Community hub, UK" },
  { name: "Future-Link Services", href: "https://future-linkservices.com/", what: "Skills & events" },
  { name: "PRESCCCU", href: "https://prescccu.com/", what: "Credit union" },
  { name: "Zemina Venture Studio", href: "https://zeminaventurestudio.com/", what: "Venture studio" },
  { name: "Sikasoft", href: "https://sikasoftonline.net/", what: "Fintech platform" },
  { name: "DCS Fund", href: "https://dcsfund.org/", what: "Micro-investment" },
  { name: "Economic Miracle", href: "https://emghana.com/", what: "Savings & loans" },
  { name: "Asankranman Microfinance", href: "https://asankranmanmicrofinance.com/", what: "Microfinance" },
  { name: "Startup Takoradi", href: "https://startuptakoradi.com/", what: "Startup community" },
];
