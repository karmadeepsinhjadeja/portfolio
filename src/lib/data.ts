// All site content lives here. Edit this file to make the portfolio yours.

export const site = {
  name: "Karmadeepsinh Jadeja",
  firstName: "Karmadeep",
  role: "React & Next.js Developer",
  tagline: "A React / Next.js developer who ships.",
  location: "India",
  // TODO: replace with your real contact details
  email: "hello@yourdomain.com",
  availability: "Available for work",
  year: 2026,
  resumeUrl: "/resume.pdf",
};

export const nav = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

export const greetings = [
  "{{ first name }}",
  "{{ founder }}",
  "{{ recruiter }}",
  "{{ fellow dev }}",
  "{{ stranger }}",
];

export const stack = [
  "React",
  "Next.js",
  "TypeScript",
  "Tailwind CSS",
  "Motion",
  "GSAP",
  "Node.js",
  "shadcn/ui",
  "Radix UI",
  "Three.js",
];

export const statement =
  "A website is the first handshake with your users. I build interfaces in React and Next.js that load fast, feel alive, and hold up when real people start clicking.";

export const pillars = [
  {
    title: "What I do",
    body: "Frontends built from a blank file: App Router architecture, typed components, design systems and the motion that ties it together.",
  },
  {
    title: "Who it's for",
    body: "Founders, studios and product teams who need a developer that cares how it looks as much as how it runs.",
  },
  {
    title: "What you get",
    body: "A codebase your team can read, a site that scores green on Core Web Vitals, and no surprises on launch day.",
  },
];

export type Project = {
  title: string;
  kind: string;
  blurb: string;
  description: string;
  tags: string[];
  stat: { value: string; label: string };
  href: string;
  theme: "light" | "dark" | "accent";
  tint: string;
};

// TODO: these are placeholder projects. Swap in your own work.
export const projects: Project[] = [
  {
    title: "Ledgerline",
    kind: "SaaS dashboard",
    blurb: "Analytics dashboard for a fintech startup",
    description:
      "A data-heavy dashboard rebuilt on the App Router with streaming server components, so the charts arrive before the user finishes blinking.",
    tags: ["Next.js", "TypeScript", "Tailwind", "Charts"],
    stat: { value: "12", label: "screens, designed and built" },
    href: "#",
    theme: "light",
    tint: "#2f7f78",
  },
  {
    title: "Northwind",
    kind: "E-commerce",
    blurb: "Headless storefront for a furniture brand",
    description:
      "A headless storefront with instant filtering, optimistic cart updates and product pages that sell the product properly.",
    tags: ["Next.js", "Headless CMS", "Motion", "Stripe"],
    stat: { value: "8", label: "templates, fully responsive" },
    href: "#",
    theme: "dark",
    tint: "#e88a2e",
  },
  {
    title: "Pulse",
    kind: "Web app",
    blurb: "Realtime team chat and presence",
    description:
      "Realtime messaging with presence, typing indicators and offline support. Feels native, runs in a tab.",
    tags: ["React", "WebSockets", "Zustand", "PWA"],
    stat: { value: "60", label: "fps, even on a budget phone" },
    href: "#",
    theme: "accent",
    tint: "#121110",
  },
  {
    title: "Atlas UI",
    kind: "Open source",
    blurb: "Accessible React component library",
    description:
      "A small, typed component library on Radix primitives. Keyboard-first, themeable with CSS variables, documented in the open.",
    tags: ["React", "Radix UI", "Storybook", "a11y"],
    stat: { value: "30+", label: "components, all accessible" },
    href: "#",
    theme: "light",
    tint: "#5b4bd6",
  },
];

export const skills = [
  "React",
  "Next.js",
  "TypeScript",
  "Tailwind CSS",
  "Motion",
  "GSAP",
  "Node.js",
  "REST & GraphQL",
  "Accessibility",
  "Performance",
];

export const services = [
  {
    title: "Frontend development",
    body: "Pixel-accurate React builds from Figma, with components you can actually reuse.",
  },
  {
    title: "Next.js applications",
    body: "App Router, server components, caching and auth. Production-ready, not demo-ready.",
  },
  {
    title: "Motion & interaction",
    body: "Scroll choreography, page transitions and micro-interactions with Motion and GSAP.",
  },
  {
    title: "Performance",
    body: "Bundle diets, image strategy and render tuning until the Lighthouse report goes green.",
  },
  {
    title: "Care & support",
    body: "Fixes, upgrades and new features after launch, for as long as you need.",
  },
];

export const faqs = [
  {
    q: "How soon are you ready to start?",
    a: "yesterday. realistically, within a week of a clear brief.",
  },
  {
    q: "Why React and Next.js?",
    a: "because they let me ship fast without painting you into a corner. server components for speed, React for everything interactive, one codebase for both.",
  },
  {
    q: "Do you work from a design, or do you design too?",
    a: "both. hand me a Figma file and i'll match it to the pixel. hand me a rough idea and i'll get you to something worth building.",
  },
  {
    q: "Who should not hire you?",
    a: "anyone who wants a template with the logo swapped. i ask questions, push back when something hurts the user, and care a little too much about load times.",
  },
  {
    q: "What's the fastest way to get your best work?",
    a: "tell me the goal, not just the task. specific feedback, early and often. then let me run.",
  },
  {
    q: "What is with the spider and the black goo?",
    a: "big fan. the spider keeps me company, and the symbiote handles the late-night commits. try the blob in the corner. we make a good team.",
  },
  {
    q: "What do you still suck at?",
    a: "estimating how long 'one small animation tweak' takes. it is never small.",
  },
];

export const socials = [
  // TODO: replace with your real profiles
  { label: "GitHub", href: "https://github.com/" },
  { label: "LinkedIn", href: "https://www.linkedin.com/" },
  { label: "Twitter", href: "https://x.com/" },
  { label: "Mail", href: `mailto:${site.email}` },
];
