"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/ui/section";
import { testimonials } from "@/lib/site";

export function TestimonialsSection() {
  const [index, setIndex] = useState(0);
  const testimonial = testimonials[index];

  return (
    <Section
      muted
      eyebrow="Testimonials"
      title="Professional relationships built on responsiveness."
      intro="Representative placeholder testimonials for suppliers, recyclers, and manufacturers."
    >
      <div className="rounded-md border border-navy/10 bg-white p-7 shadow-card dark:border-white/10 dark:bg-white/5 sm:p-10">
        <Quote className="h-9 w-9 text-electric" />
        <blockquote className="mt-6 max-w-4xl font-heading text-2xl font-bold leading-10 text-navy dark:text-white">
          “{testimonial.quote}”
        </blockquote>
        <div className="mt-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-semibold text-charcoal dark:text-white">
              {testimonial.name}
            </p>
            <p className="mt-1 text-sm text-steel dark:text-slate-300">
              {testimonial.company}
            </p>
          </div>
          <div className="flex gap-3">
            <Button
              type="button"
              variant="secondary"
              aria-label="Previous testimonial"
              onClick={() =>
                setIndex((value) =>
                  value === 0 ? testimonials.length - 1 : value - 1
                )
              }
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button
              type="button"
              variant="secondary"
              aria-label="Next testimonial"
              onClick={() =>
                setIndex((value) =>
                  value === testimonials.length - 1 ? 0 : value + 1
                )
              }
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </Section>
  );
}
