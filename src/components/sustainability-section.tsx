"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Leaf, Recycle, Sprout, TrendingDown } from "lucide-react";
import { Section } from "@/components/ui/section";

const items = [
  { title: "Reducing landfill waste", icon: TrendingDown },
  { title: "Supporting circular economy", icon: Recycle },
  { title: "Promoting recycling", icon: Sprout },
  { title: "Reducing carbon footprint", icon: Leaf }
];

export function SustainabilitySection() {
  return (
    <Section
      eyebrow="Sustainability"
      title="Turning recovered materials into a cleaner supply chain."
      intro="We support responsible recycling by helping scrap re-enter manufacturing as reusable raw material instead of becoming waste."
    >
      <div className="grid overflow-hidden rounded-md bg-[#0E8F5A] text-white shadow-premium lg:grid-cols-2">
        <div className="p-7 sm:p-10">
          <h3 className="font-heading text-3xl font-bold">
            Responsible recycling is responsible trade.
          </h3>
          <p className="mt-5 leading-8 text-white/82">
            Al Umar Trading prioritizes practical material recovery, trusted
            partners, and documentation-led exports that help suppliers and
            manufacturers participate in the circular economy.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {items.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  className="rounded-md border border-white/18 bg-white/10 p-4"
                  initial={{ opacity: 0, scale: 0.97 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.06 }}
                >
                  <Icon className="h-5 w-5" />
                  <p className="mt-3 text-sm font-semibold">{item.title}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
        <div className="relative min-h-80">
          <Image
            src="https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&w=1200&q=80"
            alt="Recycling materials prepared for reuse"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
            loading="lazy"
          />
        </div>
      </div>
    </Section>
  );
}
