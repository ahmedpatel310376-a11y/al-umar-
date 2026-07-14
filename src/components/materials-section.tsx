"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Section } from "@/components/ui/section";
import { materials } from "@/lib/site";

export function MaterialsSection() {
  return (
    <Section
      eyebrow="Materials We Deal In"
      title="Expandable scrap categories for global buyers and suppliers."
      intro="Our material focus supports industrial recovery, trading, recycling, and reusable raw material supply across diverse markets."
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
        {materials.map((material, index) => {
          const Icon = material.icon;
          return (
            <motion.article
              key={material.title}
              className="premium-card group overflow-hidden"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.035 }}
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={material.image}
                  alt={material.title}
                  fill
                  sizes="(min-width: 1024px) 20vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/45 via-navy/10 to-transparent" />
              </div>
              <div className="p-5">
                <span className="grid h-10 w-10 place-items-center rounded-md bg-electric/10 text-electric">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-heading text-lg font-bold text-navy dark:text-white">
                  {material.title}
                </h3>
              </div>
            </motion.article>
          );
        })}
      </div>
    </Section>
  );
}
