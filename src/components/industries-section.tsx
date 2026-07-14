"use client";

import { motion } from "framer-motion";
import { Factory } from "lucide-react";
import { Section } from "@/components/ui/section";
import { industries } from "@/lib/site";

export function IndustriesSection() {
  return (
    <Section
      id="industries"
      muted
      eyebrow="Industries We Serve"
      title="Supplying material pathways for heavy industry and trade."
      intro="Our network supports businesses that rely on dependable material recovery, purchasing, export, and recycling coordination."
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {industries.map((industry, index) => (
          <motion.div
            key={industry}
            className="premium-card p-6"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.05 }}
          >
            <Factory className="h-6 w-6 text-electric" />
            <h3 className="mt-5 font-heading text-lg font-bold text-navy dark:text-white">
              {industry}
            </h3>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
