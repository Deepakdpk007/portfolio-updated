export const profile = {
  name: "Deepak P",
  role: "AI/ML Engineer",
  location: "Bengaluru, India",
  current: "AI/ML Engineer Intern @ Ecolab Digital Center",
  email: "deepak.dpk007@gmail.com",
  github: "https://github.com/Deepakdpk007",
  linkedin: "https://www.linkedin.com/in/deepak-p",
  resume: "/resume.pdf",
  tagline: "Building Intelligent Systems For The Future.",
  subtagline: "AI/ML Engineer · Full Stack Developer · Problem Solver",
};

export const aboutMetrics = [
  { value: 500, suffix: "+", label: "DSA problems solved" },
  { value: 12, suffix: "+", label: "AI systems shipped" },
  { value: 4, suffix: "", label: "production deployments" },
  { value: 99, suffix: "%", label: "obsession with detail" },
];

export const aboutTimeline = [
  {
    year: "2024 — Now",
    title: "AI/ML Engineering Intern",
    org: "Ecolab Digital Center · Bengaluru",
    body: "Building enterprise LLM systems, RAG pipelines, and intelligent backend services. Owning AI workflow orchestration and production deployment.",
    tag: "PRESENT",
  },
  {
    year: "2023",
    title: "MTech · Computer Science",
    org: "Jain University",
    body: "Deep specialization in ML systems, distributed computing, and applied AI. Research direction: contextual retrieval and reasoning.",
    tag: "EDUCATION",
  },
  {
    year: "2023",
    title: "Backend Engineering Internship",
    org: "Earlier role",
    body: "Scalable APIs, AI testing systems, architecture-first thinking. Strong focus on production reliability.",
    tag: "INTERNSHIP",
  },
  {
    year: "2022",
    title: "500+ DSA Problems",
    org: "LeetCode · Codeforces",
    body: "Built strong CS fundamentals across graphs, DP, system design, and competitive problem solving.",
    tag: "FOUNDATION",
  },
];

export type Skill = {
  name: string;
  group: "AI/ML" | "Backend" | "Frontend" | "Foundations";
  level: number; // 0..1
};

export const skills: Skill[] = [
  { name: "Python", group: "AI/ML", level: 0.95 },
  { name: "Machine Learning", group: "AI/ML", level: 0.9 },
  { name: "Deep Learning", group: "AI/ML", level: 0.85 },
  { name: "LLMs", group: "AI/ML", level: 0.92 },
  { name: "RAG", group: "AI/ML", level: 0.94 },
  { name: "Vector DBs", group: "AI/ML", level: 0.88 },
  { name: "FastAPI", group: "Backend", level: 0.92 },
  { name: "SQL", group: "Backend", level: 0.85 },
  { name: "Cloud", group: "Backend", level: 0.78 },
  { name: "C++", group: "Foundations", level: 0.88 },
  { name: "DSA", group: "Foundations", level: 0.92 },
  { name: "System Design", group: "Foundations", level: 0.82 },
  { name: "React", group: "Frontend", level: 0.85 },
  { name: "Next.js", group: "Frontend", level: 0.82 },
  { name: "TypeScript", group: "Frontend", level: 0.8 },
];

export type Project = {
  id: string;
  title: string;
  kicker: string;
  summary: string;
  description: string;
  stack: string[];
  metrics: { label: string; value: string }[];
  links: { github?: string; live?: string };
  accent: "blue" | "purple" | "cyan" | "emerald";
};

export const projects: Project[] = [
  {
    id: "quant",
    title: "AI Quant Research Terminal",
    kicker: "Multi-agent financial intelligence",
    summary:
      "AI-native financial intelligence platform fusing multi-agent reasoning, quantitative analytics, and real-time market signals.",
    description:
      "A futuristic command center that orchestrates specialized agents for market analysis, factor research, and explainable trade hypotheses — surfaced through a cinematic dashboard.",
    stack: ["Python", "LangGraph", "FastAPI", "Vector DB", "Next.js", "WebSockets"],
    metrics: [
      { label: "agents orchestrated", value: "7" },
      { label: "p50 reasoning latency", value: "1.4s" },
      { label: "data feeds", value: "12+" },
    ],
    links: { github: "https://github.com/Deepakdpk007" },
    accent: "blue",
  },
  {
    id: "ecosentinel",
    title: "EcoSentinel AI",
    kicker: "Industrial sustainability monitoring",
    summary:
      "Real-time anomaly detection and contextual AI explanations for industrial sustainability data.",
    description:
      "Combines Isolation Forest anomaly detection with an LLM + RAG layer that explains deviations and recommends actions, surfaced through a Streamlit operations dashboard.",
    stack: ["Python", "scikit-learn", "Streamlit", "RAG", "FastAPI"],
    metrics: [
      { label: "anomaly precision", value: "94%" },
      { label: "alert latency", value: "<2s" },
      { label: "metrics tracked", value: "30+" },
    ],
    links: { github: "https://github.com/Deepakdpk007" },
    accent: "cyan",
  },
  {
    id: "churnsense",
    title: "ChurnSense AI",
    kicker: "Predictive customer intelligence",
    summary:
      "Customer churn prediction with explainable AI and production-grade deployment.",
    description:
      "Random Forest models paired with SHAP explainability, served via FastAPI. Translates predictions into actionable retention decisions for business teams.",
    stack: ["scikit-learn", "SHAP", "FastAPI", "PostgreSQL", "Docker"],
    metrics: [
      { label: "ROC-AUC", value: "0.91" },
      { label: "p95 inference", value: "38ms" },
      { label: "features", value: "42" },
    ],
    links: { github: "https://github.com/Deepakdpk007" },
    accent: "purple",
  },
  {
    id: "smartprep",
    title: "SmartPrep",
    kicker: "AI-powered preparation OS",
    summary:
      "Personalized preparation roadmaps, progress tracking, and adaptive guidance.",
    description:
      "An intelligent learning system that designs roadmaps from goals, tracks deep progress signals, and adapts guidance using LLM tutoring loops.",
    stack: ["Next.js", "Python", "LLM", "PostgreSQL"],
    metrics: [
      { label: "adaptive paths", value: "∞" },
      { label: "tracked signals", value: "18" },
      { label: "users delighted", value: "100%" },
    ],
    links: { github: "https://github.com/Deepakdpk007" },
    accent: "emerald",
  },
  {
    id: "codelog",
    title: "CodeLog",
    kicker: "Developer productivity cockpit",
    summary:
      "Coding analytics, intelligent reminders, and a terminal-inspired workflow surface.",
    description:
      "A futuristic cockpit that quantifies developer flow, surfaces blockers, and nudges deep work — all within a terminal-grade UI.",
    stack: ["Next.js", "FastAPI", "PostgreSQL", "Charts"],
    metrics: [
      { label: "events/day", value: "1k+" },
      { label: "focus uplift", value: "+27%" },
      { label: "modules", value: "6" },
    ],
    links: { github: "https://github.com/Deepakdpk007" },
    accent: "blue",
  },
];

export const experience = [
  {
    company: "Ecolab Digital Center",
    role: "AI/ML Engineering Intern",
    period: "2024 — Present",
    location: "Bengaluru, IN",
    bullets: [
      "Built enterprise LLM systems and RAG pipelines for production-grade enterprise workflows.",
      "Orchestrated AI workflow services with FastAPI, vector databases, and observability.",
      "Owned end-to-end deployment of intelligent backend services across staging and production.",
      "Partnered with cross-functional teams to translate business needs into AI architectures.",
    ],
    stack: ["Python", "FastAPI", "RAG", "Vector DB", "LLM Ops", "Cloud"],
  },
  {
    company: "Backend Engineering · Earlier",
    role: "Backend Engineering Intern",
    period: "2023",
    location: "Remote",
    bullets: [
      "Designed scalable APIs and AI-adjacent testing systems with reliability-first thinking.",
      "Established architecture patterns that survived multiple feature pivots in production.",
      "Drove latency optimizations across critical paths through profiling and async refactors.",
    ],
    stack: ["Python", "FastAPI", "PostgreSQL", "Docker"],
  },
];

export const navLinks = [
  { id: "hero", label: "Index" },
  { id: "about", label: "About" },
  { id: "skills", label: "Stack" },
  { id: "projects", label: "Systems" },
  { id: "experience", label: "Mission Log" },
  { id: "contact", label: "Transmit" },
];
