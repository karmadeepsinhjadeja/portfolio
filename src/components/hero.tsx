"use client";

import { useEffect, useState, type ReactNode } from "react";
import { motion } from "motion/react";
import { ArrowDown } from "lucide-react";
import { greetings, site } from "@/lib/data";
import { EASE, INTRO_DELAY } from "@/lib/utils";
import { BracketLink } from "@/components/ui/bits";
import { CornerWeb } from "@/components/spider";

function Line({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  return (
    <span className="block overflow-hidden pt-[0.06em]">
      <motion.span
        className="block"
        initial={{ y: "110%" }}
        animate={{ y: 0 }}
        transition={{ duration: 1, ease: EASE, delay: INTRO_DELAY + delay }}
      >
        {children}
      </motion.span>
    </span>
  );
}

/** Types and deletes each greeting in turn, like a template variable being filled in. */
function Typewriter() {
  const [index, setIndex] = useState(0);
  const [length, setLength] = useState(greetings[0].length);
  const [deleting, setDeleting] = useState(false);
  const word = greetings[index];

  useEffect(() => {
    let delay = deleting ? 35 : 70;
    if (!deleting && length === word.length) delay = 1800;

    const t = setTimeout(() => {
      if (!deleting && length === word.length) setDeleting(true);
      else if (deleting && length === 0) {
        setDeleting(false);
        setIndex((i) => (i + 1) % greetings.length);
      } else setLength((l) => l + (deleting ? -1 : 1));
    }, delay);
    return () => clearTimeout(t);
  }, [length, deleting, word]);

  return (
    <span aria-hidden className="font-mono text-[clamp(0.9rem,2.4vw,2.25rem)] normal-case text-accent">
      {word.slice(0, length)}
      <span className="animate-blink">|</span>
    </span>
  );
}

function Fade({ children, delay, className }: { children: ReactNode; delay: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: EASE, delay: INTRO_DELAY + delay }}
    >
      {children}
    </motion.div>
  );
}

export function Hero() {
  return (
    <section id="top" className="shell relative flex min-h-svh flex-col justify-end pb-8 pt-28">
      <CornerWeb className="w-[min(46vw,26rem)] text-ink/25" />
      <Fade delay={0.5} className="label mb-auto flex items-center justify-between text-muted">
        <span className="flex items-center gap-2">
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60" />
            <span className="relative inline-flex size-2 rounded-full bg-accent" />
          </span>
          {site.availability}
        </span>
        <span className="hidden sm:block">Your friendly neighbourhood developer · {site.location}</span>
        <span>Portfolio ©{site.year}</span>
      </Fade>

      <h1 className="@container mt-16 font-display uppercase leading-[0.86] text-accent">
        <span className="sr-only">
          Hello. Meet {site.firstName}, {site.tagline}
        </span>
        <span aria-hidden className="block text-[15cqw]">
          <span className="flex items-center gap-[0.25em]">
            <Line>Hello</Line>
            <Fade delay={0.9}>
              <Typewriter />
            </Fade>
          </span>
          <span className="flex items-end justify-between gap-6">
            <Line delay={0.1}>Meet</Line>
            <Fade delay={1} className="mb-[0.12em] hidden max-w-[22ch] md:block">
              <span className="label block text-right leading-relaxed text-ink">
                {site.tagline}
              </span>
            </Fade>
          </span>
        </span>
        <span aria-hidden className="block text-[20.5cqw]">
          <Line delay={0.2}>{site.firstName}</Line>
        </span>
      </h1>

      <Fade
        delay={1.1}
        className="mt-8 flex flex-col gap-6 border-t border-line pt-6 md:flex-row md:items-end md:justify-between"
      >
        <p className="max-w-md text-lg leading-snug text-ink/80">
          Hi, I&apos;m {site.firstName}. I build fast, modern websites and web apps with React and
          Next.js, for founders, studios and product teams.
        </p>
        <div className="flex flex-wrap items-center gap-6">
          <BracketLink href="#work">View my work</BracketLink>
          <BracketLink href="#contact">Put me to work</BracketLink>
          <a href="#about" aria-label="Scroll to about" className="hidden size-10 place-items-center rounded-full border border-line md:grid">
            <ArrowDown className="size-4 animate-bounce" />
          </a>
        </div>
      </Fade>
    </section>
  );
}
