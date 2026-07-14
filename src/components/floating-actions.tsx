"use client";

import { FileText, MessageCircle } from "lucide-react";
import { siteConfig } from "@/lib/site";

export function FloatingActions() {
  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3">
      <a
        href="#contact"
        className="hidden rounded-md bg-navy px-4 py-3 text-sm font-semibold text-white shadow-premium transition-colors hover:bg-electric sm:inline-flex"
      >
        <FileText className="mr-2 h-4 w-4" />
        Request a Quote
      </a>
      <a
        href={`https://wa.me/${siteConfig.whatsapp}`}
        target="_blank"
        rel="noreferrer"
        className="grid h-14 w-14 place-items-center rounded-md bg-[#25D366] text-white shadow-premium transition-transform hover:-translate-y-1"
        aria-label="Contact Al Umar Trading on WhatsApp"
      >
        <MessageCircle className="h-6 w-6" />
      </a>
    </div>
  );
}
