"use client";

import { useEffect, useState, type ComponentProps } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { nav, site } from "@/lib/data";
import { EASE, INTRO_DELAY } from "@/lib/utils";
import { TextRoll } from "@/components/ui/bits";

/**
 * On the home page links are plain hash anchors (smooth-scrolled by Lenis).
 * On other pages they route back to the home page section.
 */
function NavLink({ home, href, ...props }: ComponentProps<"a"> & { home: boolean; href: string }) {
  // The contact footer exists on every page, so that link always stays on the page.
  return home || href === "#contact" ? <a href={href} {...props} /> : <Link href={`/${href}`} {...props} />;
}

export function Nav({ home = true }: { home?: boolean }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <motion.header
        className="fixed inset-x-0 top-0 z-50"
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: EASE, delay: home ? INTRO_DELAY + 0.3 : 0.1 }}
      >
        <div className="shell flex items-center justify-between py-4">
          <NavLink home={home} href="#top" className="text-lg font-semibold tracking-tight">
            {site.firstName}
            <span className="text-accent">.</span>
          </NavLink>

          <nav
            aria-label="Primary"
            className="hidden items-center gap-1 rounded-full border border-line bg-paper/80 p-1 backdrop-blur-md md:flex"
          >
            {nav.slice(0, 4).map((item) => (
              <NavLink
                home={home}
                key={item.href}
                href={item.href}
                className="group rounded-full px-4 py-2 text-sm font-medium transition-colors hover:bg-ink hover:text-paper"
              >
                <TextRoll>{item.label}</TextRoll>
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <NavLink
              home={home}
              href="#contact"
              className="group flex items-center gap-2 rounded-full bg-accent py-1.5 pl-4 pr-1.5 text-sm font-semibold text-paper"
            >
              <TextRoll>Start a project</TextRoll>
              <span className="grid size-7 place-items-center rounded-full bg-paper text-accent transition-transform duration-300 group-hover:rotate-45">
                <ArrowUpRight className="size-4" />
              </span>
            </NavLink>
            <button
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
              className="grid size-10 place-items-center rounded-full border border-line bg-paper/80 backdrop-blur-md md:hidden"
            >
              {open ? <X className="size-4" /> : <Menu className="size-4" />}
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-40 flex flex-col justify-end bg-accent p-5 pb-10 text-paper md:hidden"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.6, ease: EASE }}
          >
            <ul>
              {nav.map((item, i) => (
                <li key={item.href} className="border-t border-paper/25">
                  <NavLink
                    home={home}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="flex items-baseline gap-4 py-3"
                  >
                    <span className="label">{String(i + 1).padStart(2, "0")}</span>
                    <span className="font-display text-5xl uppercase leading-none">
                      {item.label}
                    </span>
                  </NavLink>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
