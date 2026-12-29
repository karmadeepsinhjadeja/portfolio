import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Contact } from "@/components/contact";
import { Nav } from "@/components/nav";
import { Spider, WebShots } from "@/components/spider";
import { Reveal, SectionLabel, TextRoll } from "@/components/ui/bits";
import { Mockup } from "@/components/work";
import { projects, site } from "@/lib/data";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  return {
    title: `${project.title} | ${site.name}`,
    description: project.description,
  };
}

const two = (n: number) => String(n).padStart(2, "0");

/**
 * The shell (nav, spider, footer) is the same for every project, so it stays outside
 * Suspense and can be shared between navigations. Only the body reads the URL.
 */
export default function ProjectPage({ params }: Props) {
  return (
    <>
      <Nav home={false} />
      <Spider delay={0.4} />
      {/* <WebShots /> */}
      <Suspense fallback={<main id="top" className="min-h-svh" />}>
        <ProjectBody params={params} />
      </Suspense>
      <Contact />
    </>
  );
}

async function ProjectBody({ params }: Props) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();

  const project = projects[index];
  const next = projects[(index + 1) % projects.length];
  const facts = [
    { label: "Role", value: project.role },
    { label: "Year", value: project.year },
    { label: "Timeline", value: project.duration },
    { label: "Type", value: project.kind },
  ];

  return (
      <main id="top">
        {/* Header */}
        <header className="shell pb-12 pt-32 md:pt-40">
          <Reveal className="flex items-center justify-between">
            <Link href="/#work" className="group label inline-flex items-center gap-2 text-accent">
              <ArrowLeft className="size-3.5 transition-transform duration-300 group-hover:-translate-x-1" />
              <TextRoll>All work</TextRoll>
            </Link>
            <span className="label text-muted">
              {two(index + 1)} / {two(projects.length)}
            </span>
          </Reveal>

          <Reveal delay={0.1}>
            <h1 className="@container mt-10 font-display uppercase leading-[0.86] text-accent">
              <span className="block text-[clamp(4rem,19cqw,18rem)]">{project.title}</span>
            </h1>
          </Reveal>

          <Reveal delay={0.2} className="mt-8 grid gap-8 md:grid-cols-[3fr_2fr] md:items-end">
            <p className="max-w-2xl text-2xl font-medium leading-tight tracking-tight md:text-4xl">
              {project.description}
            </p>
            <div className="flex flex-wrap gap-2 md:justify-end">
              {project.tags.map((tag) => (
                <span key={tag} className="rounded-full border border-line px-4 py-2 text-sm font-medium">
                  {tag}
                </span>
              ))}
            </div>
          </Reveal>

          <dl className="mt-12 grid grid-cols-2 border-t border-ink md:grid-cols-4">
            {facts.map((fact) => (
              <div
                key={fact.label}
                className="border-b border-line py-5 md:border-b-0 md:border-l md:px-6 md:first:border-l-0 md:first:pl-0"
              >
                <dt className="label text-muted">{fact.label}</dt>
                <dd className="mt-2 text-lg font-semibold">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </header>

        {/* Hero visual */}
        <Reveal className="shell">
          <div className="group/card h-[min(70vh,40rem)] min-h-80">
            <Mockup project={project} />
          </div>
        </Reveal>

        {/* Challenge */}
        <section className="shell grid gap-8 py-24 md:grid-cols-[2fr_3fr] md:py-36">
          <SectionLabel index="01">The challenge</SectionLabel>
          <Reveal>
            <p className="text-[clamp(1.6rem,3.2vw,3rem)] font-medium leading-[1.1] tracking-tight">
              {project.challenge}
            </p>
          </Reveal>
        </section>

        {/* Approach */}
        <section className="bg-ink py-24 text-paper md:py-36" data-dark>
          <div className="shell">
            <p className="label flex items-center gap-3 text-paper/60">
              <span className="size-1.5 rounded-full bg-accent" />
              <span>02</span>
              <span className="h-px w-8 bg-paper/25" />
              <span>The approach</span>
            </p>
            <ol className="mt-12 border-t border-paper/20">
              {project.approach.map((step, i) => (
                <li
                  key={step.title}
                  className="grid gap-3 border-b border-paper/20 py-8 md:grid-cols-[6rem_1fr_1fr] md:gap-6"
                >
                  <span className="label text-paper/60">{two(i + 1)}</span>
                  <h3 className="font-display text-4xl uppercase leading-none md:text-6xl">{step.title}</h3>
                  <p className="max-w-md text-lg leading-snug text-paper/75">{step.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Results */}
        <section className="shell py-24 md:py-36">
          <SectionLabel index="03">The result</SectionLabel>
          <div className="mt-10 grid border-t border-ink md:grid-cols-3">
            {project.results.map((result, i) => (
              <Reveal
                key={result.label}
                delay={i * 0.1}
                className="border-b border-line py-8 md:border-b-0 md:border-l md:px-8 md:first:border-l-0 md:first:pl-0"
              >
                <p className="font-display text-[clamp(4rem,9vw,8rem)] leading-none text-accent">
                  {result.value}
                </p>
                <p className="label mt-3 text-muted">{result.label}</p>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-16 max-w-4xl">
            <p className="text-2xl leading-tight md:text-4xl">&ldquo;{project.takeaway}&rdquo;</p>
          </Reveal>

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="group mt-10 inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-paper"
            >
              <TextRoll>Visit live site</TextRoll>
              <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:rotate-45" />
            </a>
          )}
        </section>

        {/* Next project */}
        <Link
          href={`/work/${next.slug}`}
          className="group block border-t border-line transition-colors duration-500 hover:bg-ink hover:text-paper"
        >
          <div className="shell flex items-end justify-between gap-6 py-14 md:py-20">
            <div>
              <p className="label text-muted group-hover:text-paper/60">Next project</p>
              <p className="mt-3 font-display text-[clamp(3.5rem,12vw,12rem)] uppercase leading-[0.88]">
                {next.title}
              </p>
            </div>
            <ArrowUpRight className="mb-3 size-10 shrink-0 transition-transform duration-500 group-hover:rotate-45 md:size-20" />
          </div>
        </Link>
      </main>
  );
}
