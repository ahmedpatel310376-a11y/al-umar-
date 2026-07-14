"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { Section } from "@/components/ui/section";

const points = [
  "International trading company with offices in Dubai, Mumbai, and the USA.",
  "Scrap sourcing, inspection coordination, recycling partnerships, and exports.",
  "Built for sustainable material recovery and long-term business relationships."
];

export function AboutSection() {
  return (
    <Section
      id="about"
      eyebrow="Who We Are"
      title="Responsible trade for reusable industrial resources."
      intro="Al Umar Trading purchases industrial and metal scrap from suppliers worldwide, works with trusted recycling partners, and exports reusable raw materials to manufacturers across international markets."
    >
      <div className="grid items-center gap-10 lg:grid-cols-[1fr_0.88fr]">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
        >
          <p className="text-base leading-8 text-steel dark:text-slate-300">
            We help suppliers, manufacturers, recycling companies, exporters,
            and importers move scrap into productive use with disciplined
            documentation, practical logistics support, and transparent
            commercial communication.
          </p>
          <div className="mt-8 space-y-4">
            {points.map((point) => (
              <div key={point} className="flex gap-3">
                <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-electric" />
                <p className="text-sm leading-7 text-charcoal dark:text-slate-200">
                  {point}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="relative aspect-[4/3] overflow-hidden rounded-md shadow-premium"
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
        >
          <Image
            src="https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=1200&q=80"
            alt="International shipping containers in a logistics yard"
            fill
            sizes="(min-width: 1024px) 520px, 100vw"
            className="object-cover"
          />
        </motion.div>
      </div>
    </Section>
  );
}
