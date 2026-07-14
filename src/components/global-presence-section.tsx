"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ExternalLink, Mail, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/ui/section";
import { offices } from "@/lib/site";
import { cn } from "@/lib/utils";

export function GlobalPresenceSection() {
  const [activeOffice, setActiveOffice] = useState(offices[0]);

  return (
    <Section
      id="global"
      eyebrow="Global Presence"
      title="Offices in Dubai, Mumbai, and the USA, with trade routes built for expansion."
      intro="Our positioning connects supplier regions, recycling partners, export channels, and industrial customers across international markets."
    >
      <div className="grid gap-10 lg:grid-cols-[1.08fr_0.92fr]">
        <motion.div
          className="overflow-hidden rounded-md border border-navy/10 bg-section p-4 shadow-card dark:border-white/10 dark:bg-white/5"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <svg
            viewBox="0 0 900 480"
            className="h-auto w-full"
            role="img"
            aria-label="Animated global trade route map highlighting India, United Arab Emirates, and United States"
          >
            <rect width="900" height="480" fill="transparent" />
            <path
              d="M70 155 C180 90 275 120 365 82 C452 45 562 70 645 128 C744 198 815 180 865 244"
              fill="none"
              stroke="rgba(11,31,58,0.14)"
              strokeWidth="26"
              strokeLinecap="round"
            />
            <path
              d="M80 350 C195 292 270 325 390 270 C490 224 550 254 632 202 C736 138 810 178 855 112"
              fill="none"
              stroke="rgba(13,110,253,0.12)"
              strokeWidth="22"
              strokeLinecap="round"
            />
            <path
              className="map-route"
              d="M240 250 C340 190 420 196 515 215 C595 232 645 206 700 170"
              fill="none"
              stroke="#0D6EFD"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <path
              className="map-route"
              d="M515 215 C610 275 690 302 792 325"
              fill="none"
              stroke="#0E8F5A"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <path
              className="map-route"
              d="M218 182 C315 122 418 142 515 215"
              fill="none"
              stroke="#0D6EFD"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <circle cx="218" cy="182" r="10" fill="#0D6EFD" />
            <circle cx="515" cy="215" r="11" fill="#0D6EFD" />
            <circle cx="485" cy="248" r="11" fill="#0B1F3A" />
            <circle cx="700" cy="170" r="7" fill="#6B7280" />
            <circle cx="792" cy="325" r="7" fill="#6B7280" />
            <text x="532" y="211" fill="#0B1F3A" fontSize="20" fontWeight="700">
              UAE
            </text>
            <text x="501" y="278" fill="#0B1F3A" fontSize="20" fontWeight="700">
              India
            </text>
            <text x="180" y="165" fill="#0B1F3A" fontSize="20" fontWeight="700">
              USA
            </text>
            <text x="660" y="145" fill="#6B7280" fontSize="14">
              Future expansion
            </text>
            <text x="733" y="350" fill="#6B7280" fontSize="14">
              Buyer markets
            </text>
          </svg>
        </motion.div>

        <div>
          <div className="mb-5 grid gap-3 sm:grid-cols-3" role="tablist" aria-label="Office selector">
            {offices.map((office) => (
              <button
                key={office.key}
                type="button"
                role="tab"
                aria-selected={activeOffice.key === office.key}
                onClick={() => setActiveOffice(office)}
                className={cn(
                  "rounded-md border px-4 py-3 text-left text-sm font-semibold transition-colors",
                  activeOffice.key === office.key
                    ? "border-electric bg-electric text-white shadow-glow"
                    : "border-navy/10 bg-white text-charcoal shadow-line hover:-translate-y-0.5 hover:border-electric hover:shadow-card dark:border-white/10 dark:bg-white/5 dark:text-white"
                )}
              >
                {office.city}
              </button>
            ))}
          </div>

          <motion.div
            key={activeOffice.key}
            className="premium-card p-7"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <activeOffice.icon className="h-7 w-7 text-electric" />
            <h3 className="mt-5 font-heading text-2xl font-bold text-navy dark:text-white">
              {activeOffice.city}
            </h3>
            <p className="mt-1 text-sm font-semibold text-steel">
              {activeOffice.country}
            </p>
            <div className="mt-6 space-y-4 text-sm text-charcoal dark:text-slate-200">
              <p>{activeOffice.address}</p>
              <p className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-electric" />
                {activeOffice.phone}
              </p>
              <p className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-electric" />
                {activeOffice.email}
              </p>
            </div>
            <a href={activeOffice.map} target="_blank" rel="noreferrer">
              <Button className="mt-7" variant="secondary">
                Open Google Maps
                <ExternalLink className="h-4 w-4" />
              </Button>
            </a>
          </motion.div>
        </div>
      </div>
    </Section>
  );
}
