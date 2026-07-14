"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Section } from "@/components/ui/section";
import { faqs } from "@/lib/site";
import { cn } from "@/lib/utils";

export function FAQSection() {
  const [open, setOpen] = useState(0);

  return (
    <Section
      muted
      eyebrow="FAQ"
      title="Common questions from suppliers and buyers."
      intro="Quick answers for the first conversation. For detailed trade terms, documentation, and pricing, contact our team directly."
    >
      <div className="mx-auto max-w-4xl divide-y divide-navy/10 rounded-md border border-navy/10 bg-white shadow-card dark:divide-white/10 dark:border-white/10 dark:bg-white/5">
        {faqs.map((faq, index) => {
          const isOpen = open === index;
          return (
            <div key={faq.question}>
              <button
                type="button"
                className="flex w-full items-center justify-between gap-5 px-5 py-5 text-left"
                onClick={() => setOpen(isOpen ? -1 : index)}
                aria-expanded={isOpen}
              >
                <span className="font-heading text-lg font-bold text-navy dark:text-white">
                  {faq.question}
                </span>
                <ChevronDown
                  className={cn(
                    "h-5 w-5 shrink-0 text-electric transition-transform",
                    isOpen && "rotate-180"
                  )}
                />
              </button>
              {isOpen ? (
                <div className="px-5 pb-5 text-sm leading-7 text-steel dark:text-slate-300">
                  {faq.answer}
                </div>
              ) : null}
            </div>
          );
        })}
      </div>
    </Section>
  );
}
