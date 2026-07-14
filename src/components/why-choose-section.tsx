"use client";

import { motion } from "framer-motion";
import { Section } from "@/components/ui/section";
import { reasons, workMetrics } from "@/lib/site";

export function WhyChooseSection() {
  return (
    <Section
      muted
      eyebrow="Why Choose Us"
      title="Professional trading support built around trust."
      intro="Al Umar Trading combines practical market access, responsible sourcing, and export-focused coordination for suppliers and buyers."
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {reasons.map((reason, index) => {
          const Icon = reason.icon;
          return (
            <motion.div
              key={reason.title}
              className="premium-card p-6"
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.04 }}
            >
              <Icon className="h-6 w-6 text-electric" />
              <h3 className="mt-5 font-heading text-lg font-bold text-navy dark:text-white">
                {reason.title}
              </h3>
            </motion.div>
          );
        })}
      </div>

      <div className="mt-12 grid gap-5 md:grid-cols-4">
        {workMetrics.map((metric) => {
          const Icon = metric.icon;
          return (
            <div
              key={metric.label}
              className="rounded-md border border-white/10 bg-navy p-6 text-white shadow-premium transition-all duration-300 hover:-translate-y-1 hover:shadow-glow"
            >
              <Icon className="h-6 w-6 text-electric" />
              <p className="mt-4 text-sm text-white/65">{metric.label}</p>
              <p className="mt-1 font-heading text-2xl font-bold">{metric.value}</p>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
