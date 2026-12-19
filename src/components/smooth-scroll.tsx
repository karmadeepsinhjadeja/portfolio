"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/** Lenis smooth scrolling, driven by the GSAP ticker so ScrollTrigger stays in sync. */
export function SmoothScroll() {
  const lenis = useRef<Lenis | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const instance = new Lenis({ anchors: true, lerp: 0.1 });
    lenis.current = instance;
    instance.on("scroll", ScrollTrigger.update);

    const tick = (time: number) => instance.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      instance.destroy();
      lenis.current = null;
    };
  }, []);

  // On every route change: start at the top, or at the #section the link pointed to.
  useEffect(() => {
    const jump = (top: number) => {
      if (lenis.current) lenis.current.scrollTo(top, { immediate: true, force: true });
      else window.scrollTo(0, top);
    };

    const id = decodeURIComponent(window.location.hash.slice(1));
    if (!id) return jump(0);

    // Wait a moment so the new page has laid out before measuring the target.
    const timer = setTimeout(() => {
      const target = document.getElementById(id);
      if (target) jump(target.getBoundingClientRect().top + window.scrollY);
      ScrollTrigger.refresh();
    }, 300);
    return () => clearTimeout(timer);
  }, [pathname]);

  return null;
}
