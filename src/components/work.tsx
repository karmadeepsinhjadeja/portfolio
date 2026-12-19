import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { projects, type Project } from "@/lib/data";
import { cn } from "@/lib/utils";
import { Reveal, SectionLabel, TextRoll } from "@/components/ui/bits";

const themes: Record<Project["theme"], { card: string; sub: string; tag: string; button: string }> = {
  light: {
    card: "bg-[#fbfaf5] text-ink border-line",
    sub: "text-muted",
    tag: "border-line",
    button: "bg-ink text-paper",
  },
  dark: {
    card: "bg-ink text-paper border-ink",
    sub: "text-paper/60",
    tag: "border-paper/25",
    button: "bg-paper text-ink",
  },
  accent: {
    card: "bg-accent text-paper border-accent",
    sub: "text-paper/75",
    tag: "border-paper/40",
    button: "bg-ink text-paper",
  },
};

/** A drawn browser window standing in for a screenshot. Replace with next/image when you have real shots. */
export function Mockup({ project }: { project: Project }) {
  return (
    <div
      className="relative flex h-full min-h-64 items-end justify-center overflow-hidden rounded-2xl px-6 pt-10"
      style={{ background: project.tint }}
    >
      <span
        aria-hidden
        className="pointer-events-none absolute -right-4 -top-6 select-none font-display text-[11rem] uppercase leading-none text-white/10"
      >
        {project.title}
      </span>
      <div className="relative w-full max-w-lg translate-y-2 rounded-t-xl bg-[#fbfaf5] shadow-2xl transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/card:-translate-y-2">
        <div className="flex items-center gap-1.5 border-b border-black/10 px-4 py-3">
          <span className="size-2 rounded-full bg-black/15" />
          <span className="size-2 rounded-full bg-black/15" />
          <span className="size-2 rounded-full bg-black/15" />
          <span className="ml-3 h-4 flex-1 rounded-full bg-black/5" />
        </div>
        <div className="space-y-3 p-5">
          <div className="h-5 w-2/3 rounded" style={{ background: project.tint }} />
          <div className="h-2 w-full rounded bg-black/10" />
          <div className="h-2 w-4/5 rounded bg-black/10" />
          <div className="grid grid-cols-3 gap-3 pt-2">
            {[0.9, 0.55, 0.3].map((o) => (
              <div key={o} className="h-20 rounded-lg" style={{ background: project.tint, opacity: o }} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function Card({ project, index }: { project: Project; index: number }) {
  const t = themes[project.theme];
  return (
    <li className="md:sticky" style={{ top: `${88 + index * 20}px` }}>
      <article
        className={cn(
          "group/card grid gap-6 rounded-3xl border p-5 shadow-[0_-12px_40px_-20px_rgba(0,0,0,0.25)] md:min-h-[32rem] md:grid-cols-[2fr_3fr] md:p-7",
          t.card,
        )}
      >
        <div className="flex flex-col">
          <div className={cn("label flex items-center justify-between", t.sub)}>
            <span>
              {String(index + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
            </span>
            <span>{project.kind}</span>
          </div>

          <h3 className="mt-8 text-5xl font-semibold tracking-tighter md:text-7xl">
            <Link href={`/work/${project.slug}`} className="transition-opacity hover:opacity-70">
              {project.title}
            </Link>
          </h3>
          <p className={cn("label mt-3", t.sub)}>{project.blurb}</p>
          <p className="mt-6 max-w-md text-lg leading-snug">{project.description}</p>

          <ul className="mt-6 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <li key={tag} className={cn("rounded-full border px-3 py-1 text-sm", t.tag)}>
                {tag}
              </li>
            ))}
          </ul>

          <div className="mt-auto flex flex-wrap items-end justify-between gap-4 pt-10">
            <p>
              <span className="block font-display text-5xl leading-none">{project.stat.value}</span>
              <span className={cn("label mt-2 block max-w-40", t.sub)}>{project.stat.label}</span>
            </p>
            <Link
              href={`/work/${project.slug}`}
              className={cn(
                "group flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold",
                t.button,
              )}
            >
              <TextRoll>View project</TextRoll>
              <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:rotate-45" />
            </Link>
          </div>
        </div>

        <Mockup project={project} />
      </article>
    </li>
  );
}

export function Work() {
  return (
    <section id="work" className="shell py-24 md:py-36">
      <SectionLabel index="02">Selected work</SectionLabel>
      <Reveal className="mt-8 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <h2 className="font-display text-[clamp(3.5rem,11vw,11rem)] uppercase leading-[0.88] text-accent">
          Work I&apos;m
          <br />
          proud of
          <sup className="label ml-2 align-super text-ink">({projects.length})</sup>
        </h2>
        <p className="max-w-xs text-muted md:text-right">
          A few recent builds, each one designed with care and shipped to production.
        </p>
      </Reveal>

      <ul className="mt-14 space-y-6">
        {projects.map((project, i) => (
          <Card key={project.title} project={project} index={i} />
        ))}
      </ul>
    </section>
  );
}
