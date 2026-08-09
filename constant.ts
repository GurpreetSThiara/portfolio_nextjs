import { Mail, Phone, MapPin, Brain, Zap, Code2, Users, Home, User } from "lucide-react"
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
    "Full-stack engineer specializing in frontend-heavy SaaS interfaces — dashboards, editors, and developer tools. Portfolio of Gurpreet Singh Thiara.",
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
  { prompt: "status --check", response: "available for select frontend / SaaS UI contract work" },
] as const

export const HERO_HEADLINE = ["Interfaces engineers", "actually want to ship."]

export const HERO_SUBHEAD =
  "I build the frontend-heavy half of SaaS products — dashboards, editors, and internal tools — with the same care most teams reserve for the backend."

export const ABOUT_PARAGRAPHS = [
  "I'm a software engineer with 2+ years of hands-on experience building scalable web applications and AI-driven tools — currently shipping full-stack features at Logiciel Solutions Limited.",
  "My core stack is React, Next.js, TypeScript, and Node.js/Express, with Python/Flask on the backend when a project calls for it. I have a solid foundation in data structures, system design, and API architecture.",
  "At Logiciel, I've built an AI-assisted real estate valuation platform with interactive financial models, a full Admin Portal with JWT/OTP auth, Stripe payment pipelines, and third-party travel API integrations.",
  "Outside client work, I design and ship independent tools end to end — the three below are a fair sample of how I think about frontend problems.",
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

export const EXPERIENCE: ExperienceEntry[] = [
  {
    id: "logiciel",
    hash: "a3f9c2e",
    company: "Logiciel Solutions Limited",
    location: "Ludhiana, Punjab, India",
    period: "2024-09 — present",
    roles: [
      { title: "Software Engineer", period: "2026-04 — present", isCurrent: true },
      { title: "Associate Software Engineer", period: "2024-09 — 2026-03", isCurrent: false },
    ],
    summary: [
      "Built the frontend for an AI-assisted real estate valuation platform — interactive, multi-panel workflows for configuring complex financial models directly in the browser.",
      "Developed data-intensive dashboards with real-time financial calculations (vacancy, rent, unit-mix) and conditional multi-step validation.",
      "Modularized Income, Sales, Cost, and Land valuation logic into reusable components across a large TypeScript codebase.",
      "Implemented a spreadsheet-driven report editor and a DCF assumptions module feeding automated document generation.",
      "Built end-to-end Stripe payment/refund pipelines with webhook sync, tax aggregation, and multi-currency pricing.",
      "Shipped a full Admin Portal — JWT/OTP auth, site settings, and real-time booking/revenue analytics.",
      "Integrated RateHawk travel APIs — cancellation logic, penalty calculation, double-booking retry handling.",
      "Added Google/Apple OAuth, GDPR account deletion flows, PostHog analytics, and interactive map search.",
      "Built dynamic PDF voucher generation and HTML email pipelines with structured JSON logging.",
    ],
    tech: ["React.js", "Next.js", "TypeScript", "Node.js", "Stripe API", "RateHawk API", "PostHog", "JWT", "OAuth"],
    status: "current",
  },
  {
    id: "virtusa",
    hash: "7c1e08b",
    company: "Virtusa",
    location: "Gurugram, India",
    period: "2023-09 — 2024-07",
    roles: [{ title: "Intern", period: "2023-09 — 2024-07", isCurrent: false }],
    summary: [
      "Gained hands-on experience across full-stack development and RESTful API design.",
      "Learned backend microservices patterns, database management, and third-party integrations.",
      "Participated in code reviews, automated testing, and agile delivery cycles.",
    ],
    tech: ["JavaScript", "React", "Java", "Spring Boot", "REST APIs", "Git"],
    status: "past",
  },
]

export const SKILL_GROUPS: SkillGroup[] = [
  { id: "frontend", label: "frontend", items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "HTML5/CSS3"] },
  { id: "backend", label: "backend", items: ["Node.js/Express", "MongoDB", "PostgreSQL", "REST APIs", "Python/Flask"] },
  { id: "tooling", label: "tooling", items: ["Docker", "Git", "GitHub", "Vercel"] },
  { id: "ai", label: "ai-assisted", items: ["Claude Code", "Cursor", "Windsurf", "Gemini API"] },
]

export const TRAITS: Trait[] = [
  { id: "problem-solver", icon: Brain, title: "Problem solver", description: "I thrive on ambiguous problems and finding the simplest correct solution." },
  { id: "fast-learner", icon: Zap, title: "Fast learner", description: "New stacks and APIs are a Tuesday — I ramp quickly and ship." },
  { id: "clean-coder", icon: Code2, title: "Clean coder", description: "Maintainable, well-structured code over clever one-offs." },
  { id: "collaborator", icon: Users, title: "Collaborator", description: "I write for the next engineer, including future me." },
]

export const STATS: StatItem[] = [
  { id: "experience", value: "2+ yrs", label: "experience" },
  { id: "apps", value: "3", label: "shipped apps" },
  { id: "mtech", value: "9.5", label: "m.tech cgpa" },
  { id: "focus", value: "full-stack", label: "focus" },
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
