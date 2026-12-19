import { ArrowUpRight } from "lucide-react";
import { services } from "@/lib/data";
import { Reveal } from "@/components/ui/bits";
import { Drips } from "@/components/symbiote";

export function Services() {
  return (
    <section id="services" data-dark className="relative bg-ink py-24 text-paper md:py-36">
      <Drips className="text-ink" />
      <div className="shell">
        <p className="label flex items-center gap-3 text-paper/60">
          <span className="size-1.5 rounded-full bg-accent" />
          <span>03</span>
          <span className="h-px w-8 bg-paper/25" />
          <span>Services</span>
        </p>
        <Reveal className="mt-8 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <h2 className="text-[clamp(2.5rem,6vw,6rem)] font-semibold leading-none tracking-tighter">
            Five things
            <br />I do well
          </h2>
          <p className="max-w-xs text-paper/60 md:text-right">
            One person from the first call to launch day and after: build, polish and support.
          </p>
        </Reveal>

        <ul className="mt-14 border-t border-paper/20">
          {services.map((service, i) => (
            <li key={service.title} className="group relative border-b border-paper/20">
              {/* accent wipe on hover */}
              <span
                aria-hidden
                className="absolute inset-0 origin-bottom scale-y-0 bg-accent transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-y-100"
              />
              <div className="relative grid items-center gap-2 px-2 py-7 md:grid-cols-[6rem_1fr_1fr_3rem] md:gap-6 md:px-4">
                <span className="label text-paper/60 group-hover:text-paper">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="font-display text-4xl uppercase leading-none md:text-6xl">
                  {service.title}
                </h3>
                <p className="max-w-md text-paper/70 group-hover:text-paper">{service.body}</p>
                <ArrowUpRight className="hidden size-6 justify-self-end transition-transform duration-500 group-hover:rotate-45 md:block" />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

