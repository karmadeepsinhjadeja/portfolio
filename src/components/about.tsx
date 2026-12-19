"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { pillars, stack, statement } from "@/lib/data";
import { Reveal, SectionLabel } from "@/components/ui/bits";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function Marquee() {
  const items = [...stack, ...stack];
  return (
    <div data-dark className="overflow-hidden border-y border-line bg-ink py-4 text-paper" aria-hidden>
      <div className="flex w-max animate-marquee">
        {[0, 1].map((copy) => (
          <ul key={copy} className="flex shrink-0 items-center">
            {items.map((item, i) => (
              <li key={i} className="flex items-center font-display text-3xl uppercase md:text-5xl">
                <span className="px-6">{item}</span>
                <span className="text-accent">✦</span>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

export function About() {
  const ref = useRef<HTMLDivElement>(null);

  // Words light up one by one as the statement scrolls through the viewport.
  useGSAP(
    () => {
      gsap.fromTo(
        ".word",
        { opacity: 0.14 },
        {
          opacity: 1,
          stagger: 0.08,
          ease: "none",
          scrollTrigger: {
            trigger: ".statement",
            start: "top 80%",
            end: "bottom 45%",
            scrub: true,
          },
        },
      );
    },
    { scope: ref },
  );

  return (
    <section id="about" ref={ref} className="shell py-24 md:py-36">
      <SectionLabel index="01">About</SectionLabel>

      <p className="statement mt-10 max-w-6xl text-[clamp(1.9rem,4.6vw,4.5rem)] font-medium leading-[1.05] tracking-tight">
        {statement.split(" ").map((word, i) => (
          <span key={i} className="word inline-block whitespace-pre">
            {word}{" "}
          </span>
        ))}
      </p>

      <ul className="mt-12 flex flex-wrap gap-2">
        {stack.map((item) => (
          <li
            key={item}
            className="rounded-full border border-line bg-paper-2/60 px-4 py-2 text-sm font-medium transition-colors hover:border-ink hover:bg-ink hover:text-paper"
          >
            {item}
          </li>
        ))}
      </ul>

      <div className="mt-16 grid border-t border-ink md:grid-cols-3">
        {pillars.map((pillar, i) => (
          <Reveal
            key={pillar.title}
            delay={i * 0.1}
            className="border-b border-line py-8 md:border-b-0 md:border-l md:px-8 md:first:border-l-0 md:first:pl-0"
          >
            <h3 className="text-lg font-semibold">{pillar.title}</h3>
            <p className="mt-3 max-w-sm leading-relaxed text-muted">{pillar.body}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
