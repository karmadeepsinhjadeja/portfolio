"use client";

import type { ComponentProps, ReactNode } from "react";
import { motion } from "motion/react";
import { cn, EASE } from "@/lib/utils";

/** Text that rolls up to reveal a copy of itself on hover. Parent needs `group`. */
export function TextRoll({ children, className }: { children: string; className?: string }) {
  return (
    <span className={cn("relative inline-block overflow-hidden whitespace-nowrap align-bottom", className)}>
      <span className="block transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full">
        {children}
      </span>
      <span
        aria-hidden
        className="absolute inset-0 block translate-y-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0"
      >
        {children}
      </span>
    </span>
  );
}

/** [ BRACKET LINK ] in mono, the brackets spread on hover. */
export function BracketLink({
  children,
  className,
  ...props
}: ComponentProps<"a"> & { children: string }) {
  return (
    <a
      {...props}
      className={cn(
        "group label inline-flex items-center gap-2 py-2 text-accent",
        className,
      )}
    >
      <span className="transition-transform duration-300 group-hover:-translate-x-1">[</span>
      <TextRoll>{children}</TextRoll>
      <span className="transition-transform duration-300 group-hover:translate-x-1">]</span>
    </a>
  );
}

/** Fade-and-rise when scrolled into view. */
export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.8, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}

export function SectionLabel({ index, children }: { index: string; children: string }) {
  return (
    <p className="label flex items-center gap-3 text-muted">
      <span className="size-1.5 rounded-full bg-accent" />
      <span>{index}</span>
      <span className="h-px w-8 bg-line" />
      <span>{children}</span>
    </p>
  );
}
