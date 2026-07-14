"use client";

import { motion } from "framer-motion";
import { trustItems } from "@/lib/site";

export function TrustSection() {
  return (
    <section className="bg-white py-8 shadow-line dark:bg-navy">
      <div className="mx-auto grid max-w-7xl gap-4 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
        {trustItems.map((item, index) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={item.label}
              className="premium-card flex items-center gap-3 px-4 py-4"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
            >
              <span className="grid h-10 w-10 place-items-center rounded-md bg-electric/10 text-electric">
                <Icon className="h-5 w-5" />
              </span>
              <span className="font-semibold text-charcoal dark:text-white">
                {item.label}
              </span>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
