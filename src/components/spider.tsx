"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring, useTransform } from "motion/react";
import { cn, EASE, INTRO_DELAY } from "@/lib/utils";

/** A quarter cobweb that sits in a corner. Purely decorative. */
export function CornerWeb({ className }: { className?: string }) {
  const size = 300;
  const spokes = 7;
  const rings = [0.22, 0.4, 0.58, 0.78, 1];
  const angle = (i: number) => (i / (spokes - 1)) * (Math.PI / 2);
  const point = (i: number, r: number) =>
    [size - Math.cos(angle(i)) * r * size, Math.sin(angle(i)) * r * size] as const;
  const f = (n: number) => n.toFixed(1);

  const paths: string[] = [];
  for (let i = 0; i < spokes; i++) {
    const [x, y] = point(i, 1.05);
    paths.push(`M${size} 0L${f(x)} ${f(y)}`);
  }
  for (const r of rings) {
    for (let i = 0; i < spokes - 1; i++) {
      const [x1, y1] = point(i, r);
      const [x2, y2] = point(i + 1, r);
      // Sag each strand towards the corner so it reads as silk, not a grid.
      const [cx, cy] = [(x1 + x2) / 2, (y1 + y2) / 2];
      const [qx, qy] = [cx + (size - cx) * 0.22, cy - cy * 0.22];
      paths.push(`M${f(x1)} ${f(y1)}Q${f(qx)} ${f(qy)} ${f(x2)} ${f(y2)}`);
    }
  }

  return (
    <svg
      aria-hidden
      viewBox={`0 0 ${size} ${size}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      className={cn("pointer-events-none absolute right-0 top-0", className)}
    >
      {paths.map((d, i) => (
        <motion.path
          key={i}
          d={d}
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: EASE, delay: 0.3 + i * 0.02 }}
        />
      ))}
    </svg>
  );
}

function SpiderIcon() {
  return (
    <svg
      viewBox="0 0 48 48"
      className="size-10 md:size-12"
      fill="none"
      style={{ filter: "drop-shadow(0 0 1.5px var(--paper))" }}
    >
      <g stroke="var(--ink)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M19 20 10 14 5 5M18 24 7 22 2 15M18 28 7 31 3 40M20 32 12 39 11 46" />
        <path d="M29 20 38 14 43 5M30 24 41 22 46 15M30 28 41 31 45 40M28 32 36 39 37 46" />
      </g>
      <ellipse cx="24" cy="29" rx="8" ry="10" fill="var(--ink)" />
      <circle cx="24" cy="17" r="5.5" fill="var(--ink)" />
      <path d="M24 23l3.5 5-3.5 2.5-3.5-2.5zM24 30.5l3.5 2.5-3.5 5-3.5-5z" fill="var(--accent)" />
      <circle cx="22" cy="15.5" r="1" fill="var(--paper)" />
      <circle cx="26" cy="15.5" r="1" fill="var(--paper)" />
    </svg>
  );
}

/** A spider on a silk thread that lowers itself as you scroll. Click it to climb back to the top. */
export function Spider() {
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 60, damping: 14, mass: 0.6 });
  const height = useTransform(progress, (p) => `calc(84px + ${p.toFixed(4)} * (100vh - 230px))`);

  return (
    <motion.div
      className="pointer-events-none fixed right-3 top-0 z-[45] flex origin-top flex-col items-center md:right-4"
      initial={{ y: -200 }}
      animate={{ y: 0, rotate: [2.5, -2.5, 2.5] }}
      transition={{
        y: { duration: 1.2, ease: EASE, delay: INTRO_DELAY + 0.6 },
        rotate: { duration: 5, ease: "easeInOut", repeat: Infinity },
      }}
    >
      <motion.span aria-hidden className="block w-px bg-paper mix-blend-difference" style={{ height }} />
      <motion.a
        href="#top"
        aria-label="Back to top"
        title="Back to top"
        className="pointer-events-auto -mt-2 block cursor-pointer"
        whileHover={{ scale: 1.2, rotate: [0, -12, 12, -8, 0] }}
        whileTap={{ scale: 0.9 }}
        transition={{ duration: 0.5 }}
      >
        <SpiderIcon />
      </motion.a>
    </motion.div>
  );
}

type Shot = { id: number; x: number; y: number; fromX: number };

/** Every click slings a strand of web from the top of the screen to the pointer. */
export function WebShots() {
  const [shots, setShots] = useState<Shot[]>([]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let id = 0;
    const onDown = (e: PointerEvent) => {
      const shot = {
        id: id++,
        x: e.clientX,
        y: e.clientY,
        fromX: e.clientX > window.innerWidth / 2 ? window.innerWidth : 0,
      };
      setShots((s) => [...s, shot]);
      setTimeout(() => setShots((s) => s.filter((item) => item.id !== shot.id)), 650);
    };
    window.addEventListener("pointerdown", onDown);
    return () => window.removeEventListener("pointerdown", onDown);
  }, []);

  return (
    <svg aria-hidden className="pointer-events-none fixed inset-0 z-[90] size-full">
      <AnimatePresence>
        {shots.map((shot) => (
          <motion.g
            key={shot.id}
            stroke="var(--ink)"
            strokeWidth="1.5"
            strokeLinecap="round"
            fill="none"
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <motion.line
              x1={shot.fromX}
              y1={0}
              x2={shot.x}
              y2={shot.y}
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.18, ease: "easeOut" }}
            />
            {/* the splat where the web lands */}
            {Array.from({ length: 8 }, (_, i) => {
              const a = (i / 8) * Math.PI * 2;
              return (
                <motion.line
                  key={i}
                  x1={shot.x}
                  y1={shot.y}
                  x2={shot.x + Math.cos(a) * 16}
                  y2={shot.y + Math.sin(a) * 16}
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.2, delay: 0.16 }}
                />
              );
            })}
            <motion.circle
              cx={shot.x}
              cy={shot.y}
              r={9}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.2, delay: 0.16 }}
              style={{ transformOrigin: `${shot.x}px ${shot.y}px` }}
            />
          </motion.g>
        ))}
      </AnimatePresence>
    </svg>
  );
}
