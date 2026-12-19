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
  slug: string;
  title: string;
  kind: string;
  blurb: string;
  description: string;
  tags: string[];
  stat: { value: string; label: string };
  theme: "light" | "dark" | "accent";
  tint: string;
  // Case-study page content
  year: string;
  role: string;
  duration: string;
  liveUrl?: string;
  challenge: string;
  approach: { title: string; body: string }[];
  results: { value: string; label: string }[];
  takeaway: string;
};

// TODO: these are placeholder projects. Swap in your own work.
export const projects: Project[] = [
  {
    slug: "ledgerline",
    title: "Ledgerline",
    kind: "SaaS dashboard",
    blurb: "Analytics dashboard for a fintech startup",
    description:
      "A data-heavy dashboard rebuilt on the App Router with streaming server components, so the charts arrive before the user finishes blinking.",
    tags: ["Next.js", "TypeScript", "Tailwind", "Charts"],
    stat: { value: "12", label: "screens, designed and built" },
    theme: "light",
    tint: "#2f7f78",
    year: "2026",
    role: "Frontend developer",
    duration: "8 weeks",
    challenge:
      "The old dashboard loaded every chart on the client, so finance teams stared at spinners before they saw a single number. The brief was simple to say and hard to do: make the numbers show up first.",
    approach: [
      {
        title: "Server first",
        body: "Moved data fetching into server components and streamed each panel as it resolved, so the page is useful long before it is complete.",
      },
      {
        title: "A real design system",
        body: "Rebuilt the UI on typed, composable components with shared tokens, replacing four slightly different versions of the same table.",
      },
      {
        title: "Charts that keep up",
        body: "Virtualised long tables and memoised chart data so filtering a year of transactions stays smooth on an ordinary laptop.",
      },
    ],
    results: [
      { value: "12", label: "screens designed and built" },
      { value: "3x", label: "faster first meaningful paint" },
      { value: "1", label: "component library instead of four" },
    ],
    takeaway:
      "Speed is a feature. Nobody thanked us for the architecture, but everybody noticed the dashboard stopped making them wait.",
  },
  {
    slug: "northwind",
    title: "Northwind",
    kind: "E-commerce",
    blurb: "Headless storefront for a furniture brand",
    description:
      "A headless storefront with instant filtering, optimistic cart updates and product pages that sell the product properly.",
    tags: ["Next.js", "Headless CMS", "Motion", "Stripe"],
    stat: { value: "8", label: "templates, fully responsive" },
    theme: "dark",
    tint: "#e88a2e",
    year: "2026",
    role: "Design and development",
    duration: "6 weeks",
    challenge:
      "A furniture brand with beautiful photography and a storefront that buried it. Filtering reloaded the page, the cart felt slow, and product pages read like spreadsheets.",
    approach: [
      {
        title: "Instant filtering",
        body: "Filters live in the URL and update the grid without a reload, so every filtered view is shareable and the back button behaves.",
      },
      {
        title: "An optimistic cart",
        body: "The cart updates the moment you tap, then reconciles with the server in the background. It feels immediate because it is.",
      },
      {
        title: "Pages that sell",
        body: "Large imagery, clear dimensions and a sticky buy panel, with motion used to guide the eye rather than decorate.",
      },
    ],
    results: [
      { value: "8", label: "responsive templates" },
      { value: "0", label: "full page reloads while shopping" },
      { value: "95+", label: "Lighthouse performance score" },
    ],
    takeaway:
      "Good e-commerce gets out of the way. The best compliment was that nobody mentioned the website, only the sofas.",
  },
  {
    slug: "pulse",
    title: "Pulse",
    kind: "Web app",
    blurb: "Realtime team chat and presence",
    description:
      "Realtime messaging with presence, typing indicators and offline support. Feels native, runs in a tab.",
    tags: ["React", "WebSockets", "Zustand", "PWA"],
    stat: { value: "60", label: "fps, even on a budget phone" },
    theme: "accent",
    tint: "#121110",
    year: "2025",
    role: "Frontend developer",
    duration: "10 weeks",
    challenge:
      "Chat is easy until two people type at once on a bad connection. Pulse needed to feel as quick as a native app while living entirely in the browser.",
    approach: [
      {
        title: "State that stays honest",
        body: "A small, predictable store handles messages, presence and drafts, with optimistic sends that roll back cleanly when the network disagrees.",
      },
      {
        title: "Built for bad wifi",
        body: "Messages queue offline and sync on reconnect. The app installs as a PWA and opens instantly from the home screen.",
      },
      {
        title: "Smooth by default",
        body: "Virtualised message lists and careful rendering keep scrolling at sixty frames a second, even in a channel with years of history.",
      },
    ],
    results: [
      { value: "60", label: "fps on a budget phone" },
      { value: "<100ms", label: "perceived send time" },
      { value: "100%", label: "usable offline" },
    ],
    takeaway:
      "Realtime is mostly about what happens when things go wrong. Get the failure cases right and the happy path takes care of itself.",
  },
  {
    slug: "atlas-ui",
    title: "Atlas UI",
    kind: "Open source",
    blurb: "Accessible React component library",
    description:
      "A small, typed component library on Radix primitives. Keyboard-first, themeable with CSS variables, documented in the open.",
    tags: ["React", "Radix UI", "Storybook", "a11y"],
    stat: { value: "30+", label: "components, all accessible" },
    theme: "light",
    tint: "#5b4bd6",
    year: "2025",
    role: "Creator and maintainer",
    duration: "Ongoing",
    challenge:
      "I kept rebuilding the same dialog, menu and tabs on every project, each time slightly worse for keyboard users. Atlas is the version I only have to get right once.",
    approach: [
      {
        title: "Accessible underneath",
        body: "Every component sits on Radix primitives, so focus management, keyboard support and screen reader behaviour come correct by default.",
      },
      {
        title: "Themeable on top",
        body: "Styling runs on CSS variables. Change a handful of tokens and the whole library follows, with no build step and no runtime cost.",
      },
      {
        title: "Documented in the open",
        body: "Each component ships with typed props, usage examples and interaction tests in Storybook, so the docs cannot drift from the code.",
      },
    ],
    results: [
      { value: "30+", label: "accessible components" },
      { value: "100%", label: "keyboard navigable" },
      { value: "0", label: "runtime styling dependencies" },
    ],
    takeaway:
      "Accessibility is far cheaper as a foundation than as a fix. Building it in once beats patching it in forever.",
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
