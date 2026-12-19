"use client";

import { useRef, useState } from "react";
import { motion, useAnimationControls } from "motion/react";
import { cn } from "@/lib/utils";

const GOO = "#0b0a0a";
const DEPTHS = [38, 90, 22, 64, 30, 100, 18, 52, 80, 26, 70, 34, 96, 20, 58, 44, 86, 24, 66, 32];

/** A row of rounded drips hanging from y = base, in a 1000 x 100 box. */
function dripPath(base: number) {
  const w = 1000 / DEPTHS.length;
  let d = `M0 0H1000V${base}`;
  DEPTHS.forEach((depth, i) => {
    const x = 1000 - i * w;
    d +=
      `C${x - w * 0.15} ${base} ${x - w * 0.3} ${depth} ${x - w * 0.5} ${depth}` +
      `S${x - w * 0.85} ${base} ${x - w} ${base}`;
  });
  return `${d}V0Z`;
}

/** Goo dripping off the bottom edge of a section. The parent must be `relative`. */
export function Drips({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 1000 100"
      preserveAspectRatio="none"
      fill="currentColor"
      className={cn(
        "pointer-events-none absolute inset-x-0 top-[calc(100%-1px)] z-10 h-16 w-full md:h-28",
        className,
      )}
    >
      <motion.path
        d={dripPath(0)}
        style={{ transformOrigin: "top", transformBox: "fill-box" }}
        animate={{ scaleY: [0.75, 1, 0.75] }}
        transition={{ duration: 7, ease: "easeInOut", repeat: Infinity }}
      />
    </svg>
  );
}

const WIPE = { duration: 0.75, ease: [0.7, 0, 0.3, 1] as const };

/**
 * Symbiote mode: a wall of black goo pours down the screen and, while it covers
 * everything, the palette flips (see `html.symbiote` in globals.css).
 */
export function Symbiote() {
  const [on, setOn] = useState(false);
  const busy = useRef(false);
  const goo = useAnimationControls();

  const toggle = async () => {
    if (busy.current) return;
    const flip = () => {
      document.documentElement.classList.toggle("symbiote");
      setOn((v) => !v);
    };
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return flip();

    busy.current = true;
    await goo.start({ y: "0%", transition: WIPE });
    flip();
    await goo.start({ y: "125%", transition: WIPE });
    goo.set({ y: "-125%" });
    busy.current = false;
  };

  return (
    <>
      <button
        type="button"
        onClick={toggle}
        aria-pressed={on}
        aria-label="Symbiote mode"
        title={on ? "Shed the symbiote" : "Bond with the symbiote"}
        className="group fixed bottom-4 right-4 z-[60] grid size-12 animate-blob place-items-center bg-ink text-paper shadow-lg transition-transform duration-300 hover:scale-110"
      >
        {/* a drop of goo with two pale eyes */}
        <svg viewBox="0 0 24 24" className="size-6" fill="currentColor">
          <path d="M12 2c3 4.5 7 8 7 12.5a7 7 0 0 1-14 0C5 10 9 6.500 12 2Z" />
          <path
            fill="var(--ink)"
            d="M7.500 13.500c1.600.300 2.800 1.300 3.200 2.900-1.800.300-3.100-.800-3.200-2.900Zm9 0c-1.600.300-2.800 1.300-3.200 2.900 1.800.300 3.100-.800 3.200-2.900Z"
          />
        </svg>
      </button>

      <motion.div
        aria-hidden
        className="pointer-events-none fixed inset-x-0 top-0 z-[95] h-screen"
        style={{ backgroundColor: GOO }}
        initial={{ y: "-125%" }}
        animate={goo}
      >
        <svg
          viewBox="0 0 1000 100"
          preserveAspectRatio="none"
          fill={GOO}
          className="absolute inset-x-0 top-[calc(100%-1px)] h-[20vh] w-full"
        >
          <path d={dripPath(6)} />
        </svg>
        <svg
          viewBox="0 0 1000 100"
          preserveAspectRatio="none"
          fill={GOO}
          className="absolute inset-x-0 bottom-[calc(100%-1px)] h-[20vh] w-full rotate-180"
        >
          <path d={dripPath(6)} />
        </svg>
      </motion.div>
    </>
  );
}
