import { Mail, Phone, MapPin, Zap, Code2, Home, User, GraduationCap, CheckCheck, PencilRuler } from "lucide-react"
import type {
  NavItem,
  TabItem,
  Project,
  ExperienceEntry,
  SkillGroup,
  ContactMethod,
  SocialLink,
  Trait,
  StatItem,
} from "@/types/portfolio"

export const SITE_META = {
  title: "Gurpreet Singh Thiara — Full-Stack Engineer",
  description:
    "Full-stack engineer on five client products in real estate, travel and auctions. Portfolio of Gurpreet Singh Thiara.",
} as const

export const IDENTITY = {
  name: "Gurpreet Singh Thiara",
  role: "Full-Stack Engineer",
  company: "Logiciel Solutions Limited",
  location: "Ludhiana, Punjab, India",
  email: "thegurpreetthiara@gmail.com",
  phones: ["+91 9915116865", "+91 8872269487"],
  resumePath: "/resume.pdf",
  resumeFileName: "Gurpreet_Singh_Thiara_Resume.pdf",
} as const

export const NAV_ITEMS: NavItem[] = [
  { id: "about", label: "about" },
  { id: "stack", label: "stack" },
  { id: "experience", label: "experience" },
  { id: "work", label: "work" },
  { id: "contact", label: "contact" },
]

export const BOTTOM_TAB_ITEMS: TabItem[] = [
  { id: "hero", label: "home", icon: Home },
  { id: "about", label: "about", icon: User },
  { id: "work", label: "work", icon: Code2 },
  { id: "contact", label: "contact", icon: Mail },
]

export const HERO_TERMINAL_LINES = [
  { prompt: "whoami", response: "gurpreet singh thiara — full-stack engineer" },
  { prompt: "status --check", response: "shipping full-stack features @ Logiciel Solutions" },
] as const

export const HERO_HEADLINE = ["I ship whole features.", "Then I prove they work."]

export const HERO_SUBHEAD =
  "Full-stack engineer on five client products in real estate, travel and auctions. On the latest, I wrote 1,794 commits — 55% of the codebase — and merged 190 pull requests in four months."

export const STATUS_LABELS = {
  online: "online",
  openToConversations: "open to conversations",
  currentRole: "current role",
} as const

export const SECTION_COPY = {
  aboutTitle: "Full-stack, measured in shipped work.",
  workDescription:
    "Three independent products I designed, built and shipped on my own time — not screenshots with a tag list.",
  contactTitle: "Let's ship something.",
  contactDescription: "Open to conversations about frontend and SaaS UI engineering.",
} as const

export const ABOUT_PARAGRAPHS = [
  "I'm a software engineer with 2+ years of hands-on experience building scalable web applications and AI-driven tools — currently the largest code contributor on an online auction platform at Logiciel Solutions Limited.",
  "My core stack is React, Next.js and TypeScript on the front end, NestJS and Node.js with Prisma and PostgreSQL behind it, and Python with Flask, Redis and MongoDB when a project calls for it. I have shipped payments, role-based access control, real-time bidding over server-sent events, job queues, LLM parsing and financial calculation engines.",
  "At Logiciel I've worked on five client products across real estate, travel and auctions — starting on map-heavy front ends, picking up Python for backend services, owning payments on a hotel booking product through launch, and then starting a new auction codebase where I've written 1,794 commits and merged 190 pull requests.",
  "I check my own work with numbers: a parity suite that matched a reference workbook on 600 of 600 checks, an access-control suite that passed 141 of 141, and a load test before real-time bidding shipped. Outside client work, I design and ship independent tools end to end — three are below.",
] as const

export const PROJECTS: Project[] = [
  {
    id: "createfreecv",
    index: "01",
    name: "CreateFreeCV.com",
    domain: "AI Resume Builder",
    tagline: "ATS-safe resumes, rendered entirely in the browser.",
    problem:
      "ATS resume builders either lock good templates behind a paywall or produce PDFs that choke applicant tracking systems on the way in.",
    solution:
      "A full-stack Next.js app with a custom pdf-lib rendering pipeline that generates multi-page, ATS-safe PDFs client-side — real-time preview, no server round-trip, no rendering server to pay for.",
    tech: ["Next.js 16", "React 19", "TypeScript", "pdf-lib", "Tailwind CSS 4", "Supabase", "MongoDB"],
    features: [
      "Real-time ATS-safe resume preview",
      "Custom client-side PDF engine (pdf-lib)",
      "Supabase + MongoDB auth and storage",
      "SSR/CSR balanced for SEO and speed",
    ],
    liveUrl: "https://createfreecv.com",
    sourceUrl: "https://github.com/GurpreetSThiara/ai-resume-maker",
    timeline: "2024 — present",
    status: "active",
  },
  {
    id: "mongovision",
    index: "02",
    name: "MongoVision",
    domain: "Database GUI",
    tagline: "A MongoDB admin GUI that works as well on a phone as a desktop.",
    problem:
      "MongoDB Compass is desktop-only and heavy — most teams end up writing throwaway scripts just to inspect a collection from anywhere else.",
    solution:
      "A browser-based Mongo admin interface with a Monaco-powered query editor, a custom BSON/mongosh compiler, and a mobile-first shell that still supports real data work on a small screen.",
    tech: ["React", "TypeScript", "Vite", "Monaco Editor", "Radix UI", "JSON5"],
    features: [
      "Visual query builder + Monaco autocompletion",
      "Custom BSON / mongosh query compiler",
      "Collapsible JSON tree & spreadsheet grid views",
      "Gesture-resizable, mobile-first drawer architecture",
    ],
    liveUrl: "https://mongovision-one.vercel.app/",
    sourceUrl: "https://github.com/GurpreetSThiara/mongo-vision",
    timeline: "2024 — present",
    status: "active",
  },
  {
    id: "cosmos-ai",
    index: "03",
    name: "Cosmos AI",
    domain: "AI Reasoning Agent",
    tagline: "Gemini reasoning over live NASA and NOAA telemetry.",
    problem:
      "Public space-data APIs are powerful but disconnected — making sense of them means manually stitching together asteroid feeds, ISS telemetry, and solar-storm alerts.",
    solution:
      "An agent workspace where Gemini reasons over NASA/NOAA APIs as callable tools, streaming its reasoning live over SSE, with Recharts dashboards for asteroid, ISS, and solar-storm data.",
    tech: ["Next.js 16", "Gemini SDK", "NASA/NOAA APIs", "SSE", "Recharts", "Google OAuth", "JWT"],
    features: [
      "Gemini reasoning loop with live tool execution",
      "Real-time SSE-streamed reasoning logs",
      "Space telemetry dashboards (NeoWs, ISS, solar storms)",
      "Google OAuth + JWT sessions in HTTP-only cookies",
    ],
    liveUrl: "https://cosmosagent.vercel.app/",
    sourceUrl: "https://github.com/GurpreetSThiara/cosmos_agent",
    timeline: "2024 — present",
    status: "active",
  },
]

const PROJECT_LOCATION = "@ Logiciel Solutions"

export const EXPERIENCE: ExperienceEntry[] = [
  {
    id: "logiciel",
    hash: "a3f9c2e",
    title: "Logiciel Solutions Limited",
    location: IDENTITY.location,
    period: "2024-10 — present",
    badge: STATUS_LABELS.currentRole,
    roles: [
      { title: "Software Engineer", period: "2026-04 — present", isCurrent: true },
      { title: "Associate Software Engineer", period: "2024-10 — 2026-03", isCurrent: false },
    ],
    summary: [
      "Grew from front-end developer to primary contributor across five client products in real estate, travel and auctions — each one is logged below.",
      "Picked up Python on the job to build queues, webhooks and an LLM parser, then moved to full-stack ownership of payments, admin and launch work.",
      "Joined regular client calls for data mapping, demos and feedback, and sent daily written updates so scope questions were settled early.",
      "Write a solution design before code on every ticket; one sprint opened with 41 ticket-versus-design conflicts settled before any build started.",
      "Built 8 personal Claude Code skills — timesheet rows from real sessions, daily and weekly evidence reports, fresh-eyes code review, a pre-build checklist and a per-ticket test tracker — and shared the timesheet one company-wide.",
      "Logged 245 hours of learning: JavaScript and Next.js internals, React Native, RAG with LangChain, AWS, local language models, WebSockets, Django and TypeScript.",
      "Took part in the first internal hackathon; the team built a Slack plugin that logs huddle time to the timesheet system.",
      "Reviewed and live-tested teammates' sprint work on the shared environment and reported findings before release.",
    ],
    tech: ["Next.js", "React", "TypeScript", "NestJS", "Node.js", "Python", "PostgreSQL", "MongoDB", "Claude Code"],
  },
  {
    id: "auction",
    hash: "e41b7d9",
    title: "Online property auction platform",
    subtitle: "Full-stack developer — largest code contributor in a team of about eight",
    location: PROJECT_LOCATION,
    period: "2026-08 — present",
    summary: [
      "Made the first commit and have shipped in every sprint since: 1,794 commits (about 55% of the codebase), 190 pull requests merged, 61 tickets and 137 story points across 9 sprints.",
      "Set up the foundations — project scaffolding with strict typing, lint rules, Jest and code-standards docs — then the admin component library every later screen uses.",
      "Built a template builder with custom tabs, sections and field layouts, and auction records created from templates, for single-lot and two-level multi-lot auctions.",
      "Split a 3,215-line service into six with identical behaviour across 26 routes.",
      "Implemented role-based access control end to end — per-request permission resolution, a route guard, and a browser-level test suite that passed 141 of 141 checks across five concurrent roles.",
      "Built bidder registration with a card authorisation hold, an approval queue with bulk release, saved cards, and an append-only payments audit trail.",
      "Built the live auction panel — live monitor, house and proxy bids, price controls — on server-sent events; my spike held about 2,000 concurrent viewers with 95% of bids delivered within 34 ms.",
      "Built the buyer website: property detail and multi-lot auction pages, draft / preview / publish, per-section visibility enforced by the API, time zones, and visit booking.",
      "Delivered two full epics in one month — a buyer profile area (six stories) and admin user management with suspend, groups, custom filters and export (eight stories).",
      "Ran the legacy data migration pilot, with every record loading cleanly.",
    ],
    tech: ["Next.js 16", "React 19", "NestJS 11", "Prisma", "PostgreSQL", "S3 / CloudFront", "SSE", "Playwright", "Jest"],
  },
  {
    id: "appraisal",
    hash: "c7702fa",
    title: "AI-assisted property appraisal platform",
    subtitle: "Full-stack developer — on the client calls",
    location: PROJECT_LOCATION,
    period: "2026-06 — 2026-07",
    summary: [
      "The job was trust: appraisers would only use the platform if its numbers matched the spreadsheets they already relied on.",
      "Made direct capitalisation exact — fixed rates, value ranges and scenario labels, added adjustments and a unit mix; a 100-case parity test matched the reference workbook on 600 of 600 checks.",
      "Reverse-engineered a discounted cash flow workbook fed by hidden sheets and built an engine that matches it line by line at about 99% and ties out to the concluded value.",
      "Built an ingest pipeline that creates a project from appraisal data, and a Word report that fills from templates and regenerates when inputs change.",
      "Implemented every approach to value — sales comparison grid with staged adjustments, land valuation, cost approach and final reconciliation — each checked against the workbook.",
      "Added multiple comparable sets per approach with per-comparable include and exclude across the grid, datasheets, photos and map.",
    ],
    tech: ["Python", "Next.js", "TypeScript", "DCF modelling", "Word templating", "Parity testing"],
  },
  {
    id: "hotel-booking",
    hash: "9d03a6c",
    title: "Hotel booking platform",
    subtitle: "Full-stack developer — web app, backend and admin panel",
    location: PROJECT_LOCATION,
    period: "2025-09 — 2026-08",
    summary: [
      "Eleven months from the first sign-in screens to public launch, including the hotel supplier's API certification.",
      "Built sign-in: a multi-step auth modal, Google login, email one-time codes and automatic token refresh; later, OTP and JWT sign-in for the admin panel.",
      "Built search and hotel pages — room grouping, amenities and bed-type logic, region search with filters and sorting, map, date picker, and image optimisation for faster listings.",
      "Hardened booking: full error handling for the prebook and finish steps, timeout cases, and a double-booking error I reproduced, traced to a race condition and fixed.",
      "Owned payments start to finish — payment intents and webhooks, manual capture, card, Google Pay and Apple Pay, a payments and refunds schema, and admin refund management.",
      "Implemented pricing: star-rating commission logic with separate supplier and customer prices, and a markup driven by site settings.",
      "Built cancellation policy and penalty calculation, express checkout, and booking confirmation PDFs.",
      "Supported launch: supplier sandbox cases for certification, UAT fix rounds, product analytics, SEO metadata with server rendering, invoices and email templates.",
    ],
    tech: ["Next.js", "Node.js", "TypeScript", "Payments", "JWT / OTP", "OAuth", "Leaflet", "Formik"],
  },
  {
    id: "leasing-agent",
    hash: "5a8e1b4",
    title: "Automated leasing survey agent",
    subtitle: "Backend developer — my first Python backend",
    location: PROJECT_LOCATION,
    period: "2025-05 — 2025-08",
    summary: [
      "Three months in, the system could send outreach, follow up, receive replies by webhook and turn them into structured leasing data.",
      "Built the mailbox integration: account connection with encrypted refresh tokens, webhook subscriptions that renew themselves, and replies processed as background jobs with three retries.",
      "Built batch outreach tied to properties and reports, with replies kept in the same thread, two follow-up stages, and address verification before sending.",
      "Ran three parallel Redis-backed job queues with status tracking, first-come locking, job persistence on volumes, and graceful shutdown.",
      "Wrote the email parser — an LLM step that extracts suites and leasing terms from replies, merges them by property and removes duplicates.",
      "Made the scraper reliable with automatic re-login, session-expiry detection and retries; session reuse made it about 50% faster per property.",
      "Added one thread-safe logger with rotation and clean-up, an admin logs endpoint, and modular routes.",
    ],
    tech: ["Python", "Flask", "Dramatiq", "Redis", "MongoDB", "LLM parsing", "Docker"],
  },
  {
    id: "analytics",
    hash: "2f6c0d1",
    title: "Commercial real-estate analytics platform",
    subtitle: "Front-end developer — later the Python analytics service",
    location: PROJECT_LOCATION,
    period: "2024-12 — 2025-09",
    summary: [
      "My first client project, started eleven weeks after joining, after a Mapbox proof of concept in month two.",
      "Built the maps: zip and county polygons, one clustering and pin system shared by every map, lasso selection, and a viewport remembered across tabs.",
      "Built market and submarket analytics with multi-select regions, backed by APIs that build the region data and store it in S3.",
      "Built comps reports — editable reports and map fields, show and hide columns, lasso select, numbered map pins and PDF output.",
      "Improved speed with server-side pagination and a property page rebuilt with request cancellation and server-signed image links.",
      "Diagnosed a slow analytics calculation and cut the run from about 3 minutes to 41 seconds.",
      "Added JWT checks on every route of the Python service and carried out a database migration.",
    ],
    tech: ["Next.js", "React", "Mapbox", "AWS S3", "Python", "pandas", "MongoDB"],
  },
  {
    id: "virtusa",
    hash: "7c1e08b",
    title: "Virtusa",
    location: "Gurugram, India",
    period: "2023-09 — 2024-07",
    roles: [
      { title: "Intern", period: "2023-09 — 2024-07", isCurrent: false },
    ],
    summary: [
      "Gained hands-on experience across full-stack development and RESTful API design.",
      "Learned backend microservices patterns, database management, and third-party integrations.",
      "Participated in code reviews, automated testing, and agile delivery cycles.",
    ],
    tech: ["JavaScript", "React", "Java", "Spring Boot", "REST APIs", "Git"],
  },
]

export const SKILL_GROUPS: SkillGroup[] = [
  { id: "frontend", label: "frontend", items: ["React 19", "Next.js 16", "TypeScript", "Tailwind CSS", "Mapbox / Leaflet"] },
  { id: "backend", label: "backend", items: ["NestJS / Node.js", "MongoDB / Redis", "PostgreSQL / Prisma", "REST / SSE / webhooks", "Python / Flask"] },
  { id: "tooling", label: "tooling", items: ["Docker", "Git / GitHub", "Playwright / Jest", "AWS S3 / CloudFront"] },
  { id: "ai", label: "ai-assisted", items: ["Claude Code", "Cursor", "LangChain / RAG", "Gemini API"] },
]

export const TRAITS: Trait[] = [
  { id: "volume", icon: Zap, title: "Ships at volume", description: "1,794 commits and 190 merged pull requests in four months on one codebase, shipping in every sprint." },
  { id: "learning", icon: GraduationCap, title: "Learns in production", description: "Shipped my first Python backend in three months: job queues, webhooks and an LLM email parser." },
  { id: "correctness", icon: CheckCheck, title: "Proves correctness", description: "600 of 600 parity checks on a valuation engine; 141 of 141 on access control across five roles." },
  { id: "design", icon: PencilRuler, title: "Designs before code", description: "A written solution design for every ticket, client calls and daily updates, and reviews of teammates' work." },
]

export const STATS: StatItem[] = [
  { id: "experience", value: "2+ yrs", label: "experience" },
  { id: "products", value: "5", label: "client products" },
  { id: "mtech", value: "9.5", label: "m.tech cgpa" },
  { id: "commits", value: "1,794", label: "commits, one codebase" },
]

export const CONTACT_METHODS: ContactMethod[] = [
  { id: "email", icon: Mail, label: "email", value: IDENTITY.email, href: `mailto:${IDENTITY.email}` },
  { id: "phone", icon: Phone, label: "phone", value: IDENTITY.phones.join(", "), href: `tel:${IDENTITY.phones[0].replace(/\s+/g, "")}` },
  { id: "location", icon: MapPin, label: "location", value: IDENTITY.location, href: "#" },
]

export const SOCIAL_LINKS: SocialLink[] = [
  { id: "github", label: "GitHub", handle: "@GurpreetSThiara", href: "https://github.com/GurpreetSThiara" },
  { id: "leetcode", label: "LeetCode", handle: "@gurpreetthiara221098", href: "https://leetcode.com/u/gurpreetthiara221098/" },
  { id: "linkedin", label: "LinkedIn", handle: "@gurpreetsthiara", href: "https://www.linkedin.com/in/gurpreetsthiara/" },
]
