"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Section } from "@/components/ui/section";
import { processSteps } from "@/lib/site";

export function ProcessSection() {
  return (
    <Section
      id="services"
      muted
      eyebrow="Our Process"
      title="A clear workflow from sourcing to delivery."
      intro="Every shipment is managed through a practical trading process designed for confidence, documentation, and material flow."
    >
      <div className="grid gap-5 lg:grid-cols-5">
        {processSteps.map((step, index) => {
          const Icon = step.icon;
          return (
            <motion.div
              key={step.title}
              className="premium-card relative p-6"
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ delay: index * 0.08 }}
            >
              <div className="mb-6 flex items-center justify-between">
                <span className="text-sm font-semibold text-electric">
                  Step {index + 1}
                </span>
                {index < processSteps.length - 1 ? (
                  <ArrowRight className="hidden h-5 w-5 text-steel lg:block" />
                ) : null}
              </div>
              <span className="grid h-12 w-12 place-items-center rounded-md bg-navy text-white">
                <Icon className="h-5 w-5" />
              </span>
              <h3 className="mt-5 font-heading text-xl font-bold text-navy dark:text-white">
                {step.title}
              </h3>
              <p className="mt-3 text-sm leading-7 text-steel dark:text-slate-300">
                {step.text}
              </p>
            </motion.div>
          );
        })}
      </div>
    </Section>
  );
}
