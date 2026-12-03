import { GraduationCap, Award, Code, Database, Server, Smartphone, Mail, Phone, Linkedin, Sparkles, Workflow, CreditCard, Headset, Cpu, ShieldCheck } from "lucide-react"

export const HERO_ROLES = ["Software Engineer", "Full Stack Developer", "Product-minded Builder"]

export const ABOUT_CARDS = [
  { icon: Workflow, title: "Product-minded", content: "Start with the user journey", detail: "Make busy workflows feel clear and usable.", color: "primary" },
  { icon: Code, title: "Full-stack", content: "Connect the whole system", detail: "Frontend, APIs, data, and integrations.", color: "success" },
  { icon: ShieldCheck, title: "Quality-focused", content: "Build for reliable outcomes", detail: "Tests, validation, and careful edge-case handling.", color: "warning" },
  { icon: Sparkles, title: "Practical AI", content: "Apply AI where it helps", detail: "Receptionist summaries and speaker-based transcripts.", color: "primary" },
]

export const PROFILE_DETAILS = [
  { icon: GraduationCap, label: "B.E. Computer Science", detail: "College of Technology & Engineering · 2021–2025" },
  { icon: Award, label: "Smart India Hackathon finalist", detail: "" },
]

export const EXPERIENCE = {
  company: "PractiteDilly",
  role: "Software Engineer",
  period: "September 2025 — Present",
  intro: "Building product features for a healthcare SaaS platform used by 200+ dental offices, across patient workflows, communications, billing, and AI-assisted operations.",
  highlights: [
    { icon: Workflow, title: "Patient scheduling", detail: "Built an embeddable booking widget with OTP verification, patient lookup, insurance capture, provider and slot selection, and booking-session management." },
    { icon: Sparkles, title: "Messaging & AI", detail: "Built searchable real-time conversations, scheduled messages, attachments, read states, and SMS, email, and MMS campaign tools. Added AI call summaries and speaker-based transcripts." },
    { icon: CreditCard, title: "Payments", detail: "Integrated Stripe billing flows for subscriptions, invoices, payment requests, payment-method updates, and trial-state management." },
    { icon: Headset, title: "Desktop & quality", detail: "Contributed calling, voicemail, and device settings to an Electron and Twilio app; expanded Playwright and Jest coverage with GitHub Actions CI." },
  ],
}

export const PROJECTS = [
  {
    title: "E-Commerce Analytics",
    category: "DATA ENGINEERING · ANALYTICS · AI/BI",
    featured: true,
    description: "Built an end-to-end Databricks ELT pipeline for five CSV sources and roughly 99K orders, transforming raw data through Bronze, Silver, and Gold into business-ready analytics.",
    caseStudy: {
      pipeline: "A four-task Databricks Job chains exploration, Bronze ingestion, Silver cleaning, and Gold modeling for orders, items, customers, payments, and reviews.",
      quality: "Kept suspect rows and added flags—including 8 delivered orders missing timestamps and 789 duplicate review IDs—so analysis can filter issues instead of losing records.",
      analytics: "Four Gold marts feed an AI/BI dashboard with four KPIs and five charts for revenue trends, order status, top states, payment mix, and review scores.",
    },
    tech: ["Databricks", "Unity Catalog", "Delta Lake", "SQL", "Data Quality", "AI/BI"],
    highlights: ["5 source CSVs", "Bronze → Silver → Gold", "4-task job", "4 Gold marts", "4 KPIs + 5 charts", "2,997 repeat buyers"],
    links: {},
    color: "primary",
  },
  {
    title: "Career Compass",
    featured: false,
    description: "A dual-role job portal with recruiter posting workflows and student job discovery, search filters, and resume uploads.",
    tech: ["React.js", "Node.js", "Express", "MongoDB", "Redux Toolkit"],
    highlights: ["Recruiter & student flows", "Multi-criteria search", "Resume uploads"],
    links: { code: "https://github.com/Muskanpopli/CareerCompass", video: "https://drive.google.com/file/d/1P7bWOb4BH7es1EHb7Dksw5u6G69yice_/view", live: "https://jobportal-fas2.onrender.com/" },
    color: "primary",
  },
  {
    title: "Wealth Finance Tracker",
    featured: false,
    description: "A personal finance tracker exploring AI-assisted insights and a streamlined view of financial activity.",
    tech: ["Next.js", "Prisma", "PostgreSQL", "Gemini AI"],
    highlights: ["AI-assisted insights", "Finance dashboard", "Responsive experience"],
    links: { code: "https://github.com/Muskanpopli/Welth", video: "https://drive.google.com/file/d/1cvhd_dCm9K2-qBNfGM70CI4PNHe7K4oT/view", live: "https://welth-afjz.vercel.app/" },
    color: "success",
  },
  {
    title: "Shop Sphere",
    featured: false,
    description: "An e-commerce project with product discovery, shopping flows, and an admin dashboard.",
    tech: ["JavaScript", "Node.js", "Express.js", "MongoDB"],
    highlights: ["Product catalog", "Admin dashboard", "Shopping flows"],
    links: { code: "https://github.com/Muskanpopli/Shop-sphere", video: "https://drive.google.com/file/d/1saBqsiL52pTLgzJ8vVlZr3RM71Les9oy/view" },
    color: "warning",
  },
]

export const SKILLS = {
  "Languages & query": { items: ["Python", "SQL", "C++", "JavaScript", "TypeScript", "Java"], icon: Code },
  "Data engineering": { items: ["ETL / ELT", "Medallion Architecture", "Data Transformation", "Data Quality", "Data Validation", "Data Warehousing", "Data Modeling"], icon: Workflow },
  "Big data & platforms": { items: ["Apache Spark", "PySpark", "Spark SQL", "Databricks", "Delta Lake", "Unity Catalog", "Databricks Workflows", "Lakeflow Jobs"], icon: Server },
  "Cloud & databases": { items: ["Microsoft Azure (fundamentals)", "PostgreSQL", "MySQL", "MongoDB", "Prisma ORM"], icon: Database },
  Frontend: { items: ["React.js", "HTML5", "CSS3", "Tailwind CSS", "SCSS", "Vite", "Bootstrap"], icon: Smartphone },
  "Backend & integrations": { items: ["Node.js", "Express.js", "REST APIs", "Axios", "Pusher", "Twilio", "Stripe", "Electron", "Gemini API", "Google reCAPTCHA"], icon: Sparkles },
  "Testing & delivery": { items: ["Playwright", "Jest", "React Testing Library", "GitHub Actions", "Husky"], icon: Award },
  "Core concepts": { items: ["DSA", "OOP", "Operating Systems", "Distributed Systems", "Multithreading"], icon: Cpu },
}

export const CONTACT_METHODS = [
  { icon: Phone, label: "+91 8168933848", href: "tel:+918168933848" },
  { icon: Linkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/muskan-popli-p0609/" },
  { icon: Mail, label: "Email", href: "mailto:muskan1popli@gmail.com" },
]
