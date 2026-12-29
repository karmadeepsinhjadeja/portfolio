// Portfolio content customized for Karmadeepsinh Jadeja.
// Replace the contact placeholders and add verified project URLs/screenshots before publishing.

export const site = {
  name: "Karmadeepsinh Jadeja",
  firstName: "Karmadeep",
  role: "Frontend Developer",
  tagline: "I build thoughtful, scalable web applications with React and Next.js.",
  location: "India",
  // Add your real professional email before publishing.
  email: "karmadeepsinhjadeja444@gmail.com",
  availability: "Open to meaningful conversations",
  year: 2026,
  // Keep /resume.pdf only after adding your actual resume to the public folder.
  resumeUrl: "/resume.pdf",
};

export const nav = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Expertise", href: "#services" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

export const greetings = [
  "{{ first name }}",
  "{{ recruiter }}",
  "{{ fellow developer }}",
  "{{ designer }}",
  "{{ curious visitor }}",
];

export const stack = [
  "React",
  "Next.js",
  "TypeScript",
  "JavaScript",
  "Tailwind CSS",
  "shadcn/ui",
  "Redux Toolkit",
  "TanStack Query",
  "Formik",
  "Yup",
  "Python",
  "FastAPI",
  "PostgreSQL",
  "REST APIs",
  "AWS S3",
  "AWS Lambda",
  "Git",
  "GitHub",
];

export const statement =
  "I turn complex requirements into clear, reliable digital experiences. I build frontend applications that are thoughtfully structured, connected to real data, and designed to grow with the product.";

export const pillars = [
  {
    title: "What I build",
    body: "React and Next.js applications, analytics dashboards, admin panels, multi-role platforms, and API-driven product experiences.",
  },
  {
    title: "How I work",
    body: "I focus on maintainable component architecture, reliable API integration, practical state management, responsive interfaces, and clear user workflows.",
  },
  {
    title: "Where I'm growing",
    body: "Alongside frontend engineering, I'm expanding into Python, FastAPI, backend development, and AI-powered applications.",
  },
];

export type Project = {
  slug: string;
  title: string;
  kind: string;
  blurb: string;
  description: string;
  tags: string[];
  stat: { value: string; label: string };
  theme: "light" | "dark" | "accent";
  tint: string;
  year: string;
  role: string;
  duration: string;
  liveUrl?: string;
  challenge: string;
  approach: { title: string; body: string }[];
  results: { value: string; label: string }[];
  takeaway: string;
};

export const projects: Project[] = [
  {
    slug: "cilansify",
    title: "Cilansify",
    kind: "Project management & analytics",
    blurb: "A project-focused platform with reporting and time-tracking workflows.",
    description:
      "Cilansify is a project management application that brings project information, work tracking, and reporting into a structured interface. My work has focused on building the frontend experience and translating product requirements into reusable, API-driven screens.",
    tags: ["Next.js", "React", "TypeScript", "Tailwind CSS", "TanStack Query", "REST APIs"],
    stat: { value: "API", label: "driven application workflows" },
    theme: "light",
    tint: "#2f7f78",
    year: "2026",
    role: "Frontend Developer",
    duration: "Ongoing",
    challenge:
      "The application needs clear workflows for managing projects and understanding time spent across users and projects. The interface must make reporting data easy to filter and interpret.",
    approach: [
      {
        title: "Structured application UI",
        body: "Built reusable frontend components and organized application screens around the product's project and reporting workflows.",
      },
      {
        title: "Reporting experiences",
        body: "Worked on user-based and project-based reporting views, including date-range filters, project and user filters, summary cards, and chart visualizations.",
      },
      {
        title: "API-connected state",
        body: "Integrated API-driven data into the interface and used frontend data and state-management patterns to support interactive workflows.",
      },
    ],
    results: [
      { value: "2", label: "reporting perspectives: user and project" },
      { value: "API", label: "connected data and filters" },
      { value: "UI", label: "reusable application components" },
    ],
    takeaway:
      "Good reporting interfaces do more than display numbers: they help people explore the data and understand what is happening.",
  },
  {
    slug: "my-contribution",
    title: "My Contribution",
    kind: "Social impact platform",
    blurb: "A platform for individuals, NGOs, and corporations to share social-impact contributions.",
    description:
      "My Contribution is a social-impact platform designed around different user types and contribution workflows. The product includes media-rich submissions, category-based content, authentication, and application-wide data flows.",
    tags: ["Next.js", "React", "TypeScript", "Redux", "REST APIs", "AWS S3"],
    stat: { value: "3", label: "user types supported" },
    theme: "dark",
    tint: "#e88a2e",
    year: "2026",
    role: "Frontend Developer",
    duration: "Ongoing",
    challenge:
      "The platform needs to support distinct experiences for individuals, NGOs, and corporations while making contribution submission and media handling straightforward.",
    approach: [
      {
        title: "Multi-user workflows",
        body: "Worked on frontend flows for INDIVIDUAL, NGO, and CORPORATE users, including authentication and application state.",
      },
      {
        title: "Media contribution experience",
        body: "Integrated media-related workflows involving uploads, image handling, and AWS S3 storage.",
      },
      {
        title: "Connected application features",
        body: "Worked with REST APIs, Redux-based state management, and socket connectivity as part of the application experience.",
      },
    ],
    results: [
      { value: "3", label: "supported user categories" },
      { value: "5", label: "maximum media items per contribution" },
      { value: "API", label: "integrated application workflows" },
    ],
    takeaway:
      "A multi-role product needs more than separate screens: its shared workflows, permissions, and content model must work together consistently.",
  },
  {
    slug: "jain-sangh",
    title: "Jain Sangh",
    kind: "Community management platform",
    blurb: "A digital platform for community services, mandals, matrimony, and Tirth administration.",
    description:
      "Jain Sangh is a community-focused application with administrative tools and modules for services such as matrimony, mandal management, and Tirth facility information. The frontend includes role-aware experiences and data-driven management workflows.",
    tags: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Redux", "REST APIs"],
    stat: { value: "RBAC", label: "role-aware application experience" },
    theme: "accent",
    tint: "#121110",
    year: "2026",
    role: "Frontend Developer",
    duration: "Ongoing",
    challenge:
      "The platform brings several community and administrative workflows together. Its interface needs to present the right navigation and management features for different roles without making the experience complicated.",
    approach: [
      {
        title: "Role-aware interfaces",
        body: "Worked on dynamic navigation and administrative experiences that account for different user roles and mandal contexts.",
      },
      {
        title: "Community modules",
        body: "Developed frontend features and workflows related to matrimony, family members, mandal administration, and Tirth facilities.",
      },
      {
        title: "Reusable forms and data views",
        body: "Worked on API-connected forms, facility management interfaces, and reusable components for administrative tasks.",
      },
    ],
    results: [
      { value: "RBAC", label: "role-aware navigation and workflows" },
      { value: "API", label: "connected management modules" },
      { value: "UI", label: "reusable administrative interfaces" },
    ],
    takeaway:
      "Community platforms work best when complex administration is organized into clear, accessible workflows.",
  },
  {
    slug: "expense-tracker",
    title: "Expense Tracker",
    kind: "Full-stack learning project",
    blurb: "A personal finance application built while exploring full-stack development.",
    description:
      "An expense-tracking application concept built with a Next.js frontend and a Python FastAPI backend. The project explores user authentication, expense records, categories, and a PostgreSQL data model.",
    tags: ["Next.js", "React", "Python", "FastAPI", "PostgreSQL", "JWT"],
    stat: { value: "Full-stack", label: "learning project" },
    theme: "light",
    tint: "#5b4bd6",
    year: "2026",
    role: "Personal project",
    duration: "Ongoing",
    challenge:
      "The goal is to understand and implement a complete application flow, from frontend forms and authentication to backend endpoints and persistent relational data.",
    approach: [
      {
        title: "API backend",
        body: "Built practice APIs with FastAPI and SQLAlchemy, backed by PostgreSQL.",
      },
      {
        title: "Authentication",
        body: "Worked through registration, login, password hashing, JWT authentication, and token-expiration handling.",
      },
      {
        title: "Frontend integration",
        body: "Planned a Next.js interface for managing expenses, categories, budgets, and monthly summaries.",
      },
    ],
    results: [
      { value: "FastAPI", label: "backend framework" },
      { value: "PostgreSQL", label: "relational database" },
      { value: "JWT", label: "authentication workflow explored" },
    ],
    takeaway:
      "Building a backend alongside the frontend has helped me understand the full lifecycle of application data and authentication.",
  },
];

export const skills = [
  "JavaScript",
  "TypeScript",
  "React",
  "Next.js",
  "HTML5",
  "CSS3",
  "Tailwind CSS",
  "shadcn/ui",
  "Redux Toolkit",
  "TanStack Query",
  "Formik",
  "Yup",
  "Python",
  "FastAPI",
  "PostgreSQL",
  "SQLAlchemy",
  "REST API integration",
  "AWS S3",
  "AWS Lambda",
  "WebSockets",
  "Git",
  "GitHub",
  "Postman",
];

export const services = [
  {
    title: "Frontend engineering",
    body: "Building responsive, maintainable web applications with React, Next.js, TypeScript, and reusable component patterns.",
  },
  {
    title: "Dashboards & admin applications",
    body: "Developing data-driven dashboards, reporting interfaces, admin panels, and multi-role application workflows.",
  },
  {
    title: "API integration & state management",
    body: "Connecting frontend experiences to REST APIs and managing server and application state with tools such as TanStack Query and Redux Toolkit.",
  },
  {
    title: "UI implementation",
    body: "Turning product requirements and design references into consistent, accessible, responsive interfaces.",
  },
  {
    title: "Full-stack & AI exploration",
    body: "Expanding beyond frontend with Python, FastAPI, PostgreSQL, and practical AI and LLM integrations.",
  },
];

export const faqs = [
  {
    q: "What do you specialize in?",
    a: "I work primarily on frontend engineering with React, Next.js, and TypeScript, building dashboards, admin panels, and API-driven web applications.",
  },
  {
    q: "Do you work with backend technologies?",
    a: "Yes. I have been learning and building with Python, FastAPI, PostgreSQL, and SQLAlchemy to strengthen my full-stack development skills.",
  },
  {
    q: "What kinds of products have you worked on?",
    a: "My work includes project management and analytics, social-impact workflows, and community and administrative platforms.",
  },
  {
    q: "How do you approach application architecture?",
    a: "I focus on clear feature organization, reusable components, typed code, predictable state management, and API integration that is maintainable as the application grows.",
  },
  {
    q: "What are you learning now?",
    a: "I'm growing my skills in AI engineering, LLM integrations, RAG systems, intelligent agents, and backend architecture.",
  },
  {
    q: "Are you open to connecting?",
    a: "I'm currently employed and interested in connecting with developers, designers, and people building useful products. You can reach me through the contact links on this site.",
  },
];

export const socials = [
  // Replace these placeholders with your real profile URLs before publishing.
  { label: "GitHub", href: "https://github.com/karmadeepsinhjadeja" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/karmadeepsinhjadeja" },
  { label: "Mail", href: `mailto:${site.email}` },
];
