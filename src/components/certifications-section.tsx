"use client";

import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/ui/section";
import { certifications, downloads } from "@/lib/site";

export function CertificationsSection() {
  return (
    <Section
      eyebrow="Certifications & Downloads"
      title="Document-ready for international business discussions."
      intro="Use these placeholder download areas for company profile, licenses, certifications, and brochures as official files become available."
    >
      <div className="grid gap-5 md:grid-cols-4">
        {certifications.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.title}
              className="premium-card p-6"
            >
              <Icon className="h-6 w-6 text-electric" />
              <h3 className="mt-5 font-heading text-lg font-bold text-navy dark:text-white">
                {item.title}
              </h3>
              <p className="mt-2 text-sm text-steel dark:text-slate-300">
                {item.detail}
              </p>
            </div>
          );
        })}
      </div>

      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {downloads.map((download) => (
          <a
            key={download.href}
            href={download.href}
            download
            className="premium-card block bg-section p-5 dark:bg-white/5"
          >
            <div className="flex items-center justify-between gap-4">
              <span className="font-semibold text-charcoal dark:text-white">
                {download.title}
              </span>
              <Button type="button" size="sm" variant="secondary">
                <Download className="h-4 w-4" />
              </Button>
            </div>
          </a>
        ))}
      </div>
    </Section>
  );
}
