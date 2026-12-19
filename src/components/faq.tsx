"use client";

import * as Accordion from "@radix-ui/react-accordion";
import { Plus } from "lucide-react";
import { faqs } from "@/lib/data";
import { Reveal, SectionLabel } from "@/components/ui/bits";

export function Faq() {
  return (
    <section id="faq" className="shell grid gap-12 py-24 md:grid-cols-[2fr_3fr] md:py-36">
      <div className="md:sticky md:top-28 md:self-start">
        <SectionLabel index="04">FAQ</SectionLabel>
        <Reveal>
          <h2 className="mt-8 font-display text-[clamp(3.5rem,8vw,8rem)] uppercase leading-[0.88] text-accent">
            Before
            <br />
            you ask
          </h2>
          <p className="mt-6 max-w-xs text-muted">
            Still deciding? Write a few lines about your project and I&apos;ll reply with an honest
            recommendation.
          </p>
        </Reveal>
      </div>

      <Accordion.Root type="single" collapsible defaultValue="item-0" className="border-t border-ink">
        {faqs.map((faq, i) => (
          <Accordion.Item key={faq.q} value={`item-${i}`} className="border-b border-line">
            <Accordion.Header>
              <Accordion.Trigger className="group flex w-full items-start gap-6 py-6 text-left">
                <span className="label pt-2 text-accent">{String(i + 1).padStart(2, "0")}</span>
                <span className="flex-1 font-display text-2xl uppercase leading-tight transition-colors group-hover:text-accent md:text-4xl">
                  {faq.q}
                </span>
                <span className="grid size-9 shrink-0 place-items-center rounded-full border border-line transition-all duration-300 group-data-[state=open]:rotate-45 group-data-[state=open]:border-accent group-data-[state=open]:bg-accent group-data-[state=open]:text-paper">
                  <Plus className="size-4" />
                </span>
              </Accordion.Trigger>
            </Accordion.Header>
            <Accordion.Content className="overflow-hidden data-[state=closed]:animate-acc-up data-[state=open]:animate-acc-down">
              <p className="max-w-xl pb-8 pl-[2.9rem] text-lg leading-snug text-ink/80">{faq.a}</p>
            </Accordion.Content>
          </Accordion.Item>
        ))}
      </Accordion.Root>
    </section>
  );
}
