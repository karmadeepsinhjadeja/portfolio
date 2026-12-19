"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { site } from "@/lib/data";
import { EASE } from "@/lib/utils";

const DURATION = 1500;

export function Preloader() {
  const [count, setCount] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const start = performance.now();
    let raf = 0;
    let timeout: ReturnType<typeof setTimeout>;

    const tick = (now: number) => {
      const p = Math.min((now - start) / DURATION, 1);
      setCount(Math.round((1 - Math.pow(1 - p, 3)) * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
      else timeout = setTimeout(() => setDone(true), 250);
    };
    raf = requestAnimationFrame(tick);
    // Never leave the page covered if rAF is throttled (background tab).
    const failsafe = setTimeout(() => setDone(true), DURATION + 1500);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(timeout);
      clearTimeout(failsafe);
    };
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          key="preloader"
          className="fixed inset-0 z-[100] flex flex-col justify-between bg-ink p-5 text-paper md:p-8"
          exit={{ y: "-100%" }}
          transition={{ duration: 0.9, ease: EASE }}
        >
          <div className="label flex items-center justify-between">
            <span className="flex items-center gap-2">
              <span className="size-1.5 animate-blink rounded-full bg-accent" />
              Building
            </span>
            <span className="tabular-nums">{String(count).padStart(3, "0")}</span>
          </div>

          <div>
            <div className="h-px w-full bg-paper/15">
              <div
                className="h-px origin-left bg-accent"
                style={{ transform: `scaleX(${count / 100})` }}
              />
            </div>
            <p className="mt-4 font-display text-[clamp(4rem,19vw,19rem)] uppercase leading-[0.9]">
              {site.firstName}
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
