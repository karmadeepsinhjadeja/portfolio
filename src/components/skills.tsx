"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { skills } from "@/lib/data";
import { BracketLink } from "@/components/ui/bits";

/** Sharp at the middle of the viewport, blurred and faded towards the edges. */
function Word({ children }: { children: string }) {
  const ref = useRef<HTMLLIElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const filter = useTransform(
    scrollYProgress,
    [0.1, 0.42, 0.58, 0.9],
    ["blur(10px)", "blur(0px)", "blur(0px)", "blur(10px)"],
  );
  const opacity = useTransform(scrollYProgress, [0.1, 0.42, 0.58, 0.9], [0.12, 1, 1, 0.12]);

  return (
    <motion.li ref={ref} style={{ filter, opacity }} className="will-change-[filter,opacity]">
      {children}
    </motion.li>
  );
}

export function Skills() {
  return (
    <section className="shell grid gap-10 py-24 md:grid-cols-2 md:gap-16 md:py-36">
      <div className="md:sticky md:top-[32vh] md:self-start md:text-right">
        <h2 className="font-display text-[clamp(2.5rem,4.5vw,4.5rem)] uppercase leading-[0.95] text-accent">
          I&apos;m your person
          <br />
          to get it shipped
        </h2>
        <p className="mt-6 max-w-md text-lg leading-snug text-ink/80 md:ml-auto">
          i&apos;ve rebuilt slow sites into fast ones. i&apos;ve turned static Figma files into
          interfaces that move. i&apos;ve untangled state that nobody wanted to touch. name it,
          i&apos;ve probably built it. if not, i&apos;ll figure it out.
        </p>
        <BracketLink href="#contact" className="mt-6">
          Put me to work
        </BracketLink>
      </div>

      <ul className="font-display text-[clamp(3rem,8.5vw,8.5rem)] uppercase leading-[0.95]">
        {skills.map((skill) => (
          <Word key={skill}>{skill}</Word>
        ))}
      </ul>
    </section>
  );
}
