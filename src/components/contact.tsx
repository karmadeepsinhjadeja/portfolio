"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight } from "lucide-react";
import { site, socials } from "@/lib/data";
import { BracketLink, TextRoll } from "@/components/ui/bits";
import { CornerWeb } from "@/components/spider";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function Contact() {
  const ref = useRef<HTMLElement>(null);

  // The headline drifts sideways as the footer scrolls in.
  useGSAP(
    () => {
      gsap.fromTo(
        ".drift",
        { xPercent: 12 },
        {
          xPercent: -12,
          ease: "none",
          scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom bottom", scrub: 0.6 },
        },
      );
    },
    { scope: ref },
  );

  return (
    <footer id="contact" ref={ref} className="relative overflow-hidden bg-accent pt-24 text-paper md:pt-36">
      <CornerWeb className="w-[min(50vw,30rem)] text-ink/35" />
      <div className="shell">
        <p className="label flex items-center gap-3">
          <span className="size-1.5 rounded-full bg-paper" />
          <span>05</span>
          <span className="h-px w-8 bg-paper/40" />
          <span>Contact</span>
        </p>
        <p className="mt-8 max-w-xl text-2xl leading-tight md:text-4xl">
          i&apos;m even better in conversation. tell me what you&apos;re building and say hi at
        </p>
        <a
          href={`mailto:${site.email}`}
          className="group mt-6 inline-flex items-center gap-3 border-b-2 border-paper pb-1 text-2xl font-semibold md:text-5xl"
        >
          <TextRoll>{site.email}</TextRoll>
          <ArrowUpRight className="size-6 transition-transform duration-300 group-hover:rotate-45 md:size-10" />
        </a>
      </div>

      <p
        aria-hidden
        className="drift mt-16 whitespace-nowrap text-center font-display text-[clamp(6rem,26vw,26rem)] uppercase leading-[0.85] text-ink"
      >
        Let&apos;s build
      </p>

      <div data-dark className="bg-ink">
        <div className="shell">
          <ul className="grid grid-cols-2 border-b border-paper/15 md:grid-cols-4">
            {socials.map((social, i) => (
              <li key={social.label} className="border-paper/15 md:border-l md:first:border-l-0">
                <a
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-baseline gap-3 py-6 md:px-6"
                >
                  <span className="label text-paper/50">{String(i + 1).padStart(2, "0")}</span>
                  <TextRoll className="font-display text-2xl uppercase md:text-3xl">
                    {social.label}
                  </TextRoll>
                </a>
              </li>
            ))}
          </ul>
          <div className="label flex flex-col items-start justify-between gap-3 py-6 text-paper/60 md:flex-row md:items-center">
            <span>
              © {site.year} {site.name}. All rights reserved.
            </span>
            <span>Handmade with React, Next.js and too much coffee</span>
            <BracketLink href="#top">Back to top</BracketLink>
          </div>
        </div>
      </div>
    </footer>
  );
}
