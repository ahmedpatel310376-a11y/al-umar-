"use client";

import { useState } from "react";
import { Linkedin, Mail, MapPin, Phone, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { navItems, offices, siteConfig } from "@/lib/site";

export function Footer() {
  const [subscribed, setSubscribed] = useState(false);

  return (
    <footer className="bg-[#061224] py-14 text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 md:grid-cols-2 lg:grid-cols-[1.25fr_0.75fr_1fr_1fr_1.15fr] lg:px-8">
        <div>
          <div className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-md bg-white font-heading text-sm font-bold text-navy">
              AU
            </span>
            <span className="font-heading text-lg font-bold">Al Umar Trading</span>
          </div>
          <p className="mt-5 text-sm leading-7 text-white/65">
            International scrap trading and recycling company connecting
            suppliers, recycling partners, and manufacturers.
          </p>
        </div>

        <div>
          <h3 className="font-heading font-bold">Quick Links</h3>
          <div className="mt-5 space-y-3">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="block text-sm text-white/65 transition-colors hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="font-heading font-bold">Contact</h3>
          <div className="mt-5 space-y-4 text-sm text-white/65">
            <a href={`mailto:${siteConfig.email}`} className="flex items-center gap-3">
              <Mail className="h-4 w-4 text-electric" />
              {siteConfig.email}
            </a>
            <a href={`tel:${siteConfig.phone}`} className="flex items-center gap-3">
              <Phone className="h-4 w-4 text-electric" />
              {siteConfig.phone}
            </a>
            <a href="#" aria-label="LinkedIn" className="inline-flex">
              <Linkedin className="h-5 w-5 text-white/70" />
            </a>
          </div>
        </div>

        <div>
          <h3 className="font-heading font-bold">Offices</h3>
          <div className="mt-5 space-y-3">
            {offices.map((office) => (
              <a
                key={office.key}
                href={office.map}
                target="_blank"
                rel="noreferrer"
                className="flex items-start gap-3 text-sm text-white/65 transition-colors hover:text-white"
              >
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-electric" />
                <span>{office.city}</span>
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="font-heading font-bold">Newsletter</h3>
          <p className="mt-5 text-sm leading-7 text-white/65">
            Placeholder signup for future recycling and trade updates.
          </p>
          <form
            className="mt-5 flex gap-2"
            onSubmit={(event) => {
              event.preventDefault();
              setSubscribed(true);
            }}
          >
            <Input
              type="email"
              required
              placeholder="Email address"
              className="border-white/10 bg-white/10 text-white placeholder:text-white/45"
            />
            <Button type="submit" aria-label="Subscribe to newsletter">
              <Send className="h-4 w-4" />
            </Button>
          </form>
          {subscribed ? (
            <p className="mt-3 text-xs font-semibold text-recycled">
              Thank you for subscribing.
            </p>
          ) : null}
        </div>
      </div>

      <div className="mx-auto mt-12 flex max-w-7xl flex-col gap-4 border-t border-white/10 px-4 pt-6 text-sm text-white/55 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <p>Copyright © {new Date().getFullYear()} Al Umar Trading. All rights reserved.</p>
        <div className="flex gap-5">
          <a href="#">Privacy Policy</a>
          <a href="#">Terms</a>
        </div>
      </div>
    </footer>
  );
}
