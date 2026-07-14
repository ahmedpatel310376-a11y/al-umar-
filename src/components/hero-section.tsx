"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowDown, ArrowRight, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative flex min-h-[92svh] items-center overflow-hidden bg-navy pt-20"
    >
      <Image
        src="https://images.unsplash.com/photo-1494412519320-aa613dfb7738?auto=format&fit=crop&w=1800&q=85"
        alt="Cargo port with shipping containers and industrial cranes"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-navy/72" />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(11,31,58,0.92),rgba(11,31,58,0.55),rgba(11,31,58,0.2))]" />

      <div className="relative mx-auto w-full max-w-7xl px-4 pb-16 pt-14 sm:px-6 lg:px-8">
        <motion.div
          className="max-w-4xl"
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.24em] text-white/80">
            International Scrap Trading & Recycling
          </p>
          <h1 className="max-w-5xl font-heading text-4xl font-bold leading-tight text-white sm:text-6xl lg:text-7xl">
            Transforming Scrap into Global Resources
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-white/82 sm:text-xl">
            Connecting suppliers with international markets through responsible
            recycling and global trade.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <a href="#contact">
              <Button size="lg" variant="gradient">
                Get in Touch
                <ArrowRight className="h-4 w-4" />
              </Button>
            </a>
            <a href="#contact">
              <Button size="lg" variant="outline">
                Request Quote
                <FileText className="h-4 w-4" />
              </Button>
            </a>
          </div>
        </motion.div>

        <div className="mt-16 grid max-w-5xl grid-cols-2 gap-3 sm:grid-cols-5">
          {["Dubai", "Mumbai", "USA", "Global Sourcing", "Export Ready"].map((item) => (
            <div
              key={item}
              className="rounded-md border border-white/20 bg-white/10 px-4 py-3 text-sm font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur transition-transform duration-300 hover:-translate-y-1"
            >
              {item}
            </div>
          ))}
        </div>
      </div>

      <a
        href="#about"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-sm font-semibold text-white/75 md:flex"
      >
        Scroll Down
        <ArrowDown className="h-4 w-4 animate-bounce" />
      </a>
    </section>
  );
}
