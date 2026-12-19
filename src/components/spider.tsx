"use client";

import { useEffect, useState } from "react";
import {
  AnimatePresence,
  animate,
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTime,
  useTransform,
} from "motion/react";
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
  // One side's legs; the other side is the same group mirrored.
  const legs = (
    <path d="M55 37 65 25 61 8M58 42 77 33 93 45M57 48 76 53 85 82M54 53 66 67 64 97" />
  );
  return (
    <svg
      viewBox="0 0 100 100"
      className="size-14 md:size-[4.5rem]"
      fill="currentColor"
      // A paper-coloured halo: invisible on light sections, an outline on dark ones.
      style={{ filter: "drop-shadow(0 0 0.6px var(--paper)) drop-shadow(0 0 0.6px var(--paper)) drop-shadow(0 0 1px var(--paper))" }}
    >
      <g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M50 0V32" strokeWidth="1.2" />
        {legs}
        <g transform="matrix(-1 0 0 1 100 0)">{legs}</g>
      </g>
      <ellipse cx="50" cy="42" rx="9.5" ry="11.5" />
      <circle cx="50" cy="55" r="4.5" />
    </svg>
  );
}

/** A spider on a silk thread that lowers itself as you scroll. Click it to climb back to the top. */
export function Spider({ delay = INTRO_DELAY + 0.6 }: { delay?: number }) {
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 60, damping: 14, mass: 0.6 });
  const height = useTransform(progress, (p) => `calc(84px + ${p.toFixed(4)} * (100vh - 230px))`);


  // Thread and spider are two layers that sway in step. The thread layer blends with the
  // page (difference), so it is black on light sections and white on dark ones. Blending
  // has to sit on the fixed layer itself: a transformed parent would isolate it.
  const layer =
    "pointer-events-none fixed right-3 top-0 flex w-14 origin-top flex-col items-center md:right-4 md:w-[4.5rem]";
  // One shared pair of motion values drives both layers, so they can never drift apart.
  const time = useTime();
  const rotate = useTransform(time, (t) => 2.5 * Math.cos((t / 5000) * Math.PI * 2));
  const y = useMotionValue(-200);
  useEffect(() => {
    const controls = animate(y, 0, { duration: 1.2, ease: EASE, delay });
    return () => controls.stop();
  }, [y, delay]);
  const sway = { style: { y, rotate } };

  return (
    <>
      <motion.div aria-hidden className={cn(layer, "z-[45] mix-blend-difference")} {...sway}>
        <motion.span className="block w-px bg-white" style={{ height }} />
      </motion.div>
      <motion.div className={cn(layer, "z-[46]")} {...sway}>
        <motion.span aria-hidden className="block w-px" style={{ height }} />
        <motion.a
          href="#top"
          aria-label="Back to top"
          title="Back to top"
          className="pointer-events-auto -mt-px block origin-top cursor-pointer text-ink"
          whileHover={{ scale: 1.2 }}
          whileTap={{ scale: 0.9 }}
          transition={{ duration: 0.3 }}
        >
          <SpiderIcon />
        </motion.a>
      </motion.div>
    </>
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
    <svg aria-hidden className="pointer-events-none fixed inset-0 z-[90] size-full mix-blend-difference">
      <AnimatePresence>
        {shots.map((shot) => (
          <motion.g
            key={shot.id}
            stroke="#fff"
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
