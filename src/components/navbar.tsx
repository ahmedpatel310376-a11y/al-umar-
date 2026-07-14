"use client";

import { useEffect, useState } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import { navItems } from "@/lib/site";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { theme, setTheme } = useTheme();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b border-white/10 transition-all",
        scrolled
          ? "bg-white/86 shadow-line backdrop-blur dark:bg-navy/82"
          : "bg-navy/35 backdrop-blur-sm"
      )}
    >
      <nav
        className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8"
        aria-label="Primary navigation"
      >
        <a href="#home" className="flex items-center gap-3" aria-label="Al Umar Trading home">
          <span className="grid h-11 w-11 place-items-center rounded-md bg-white font-heading text-sm font-bold text-navy shadow-line ring-1 ring-white/40">
            AU
          </span>
          <span
            className={cn(
              "font-heading text-lg font-bold",
              scrolled ? "text-navy dark:text-white" : "text-white"
            )}
          >
            Al Umar Trading
          </span>
        </a>

        <div className="hidden items-center gap-7 lg:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={cn(
                "relative text-sm font-semibold transition-colors after:absolute after:-bottom-2 after:left-0 after:h-0.5 after:w-0 after:bg-electric after:transition-all hover:text-electric hover:after:w-full",
                scrolled ? "text-charcoal dark:text-white" : "text-white"
              )}
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <button
            type="button"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className={cn(
              "grid h-10 w-10 place-items-center rounded-md border transition-colors",
              scrolled
                ? "border-navy/10 text-navy hover:border-electric dark:border-white/15 dark:text-white"
                : "border-white/30 text-white hover:bg-white/10"
            )}
            aria-label="Toggle dark mode"
          >
            <Sun className="h-4 w-4 dark:hidden" />
            <Moon className="hidden h-4 w-4 dark:block" />
          </button>
          <a href="#contact">
            <Button variant="gradient">Request Quote</Button>
          </a>
        </div>

        <button
          type="button"
          className={cn(
            "grid h-10 w-10 place-items-center rounded-md border lg:hidden",
            scrolled
              ? "border-navy/10 text-navy dark:border-white/15 dark:text-white"
              : "border-white/30 text-white"
          )}
          onClick={() => setOpen((value) => !value)}
          aria-label="Open navigation menu"
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {open ? (
        <div className="border-t border-navy/10 bg-white px-4 py-5 shadow-premium dark:border-white/10 dark:bg-navy lg:hidden">
          <div className="flex flex-col gap-4">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="text-sm font-semibold text-charcoal dark:text-white"
              >
                {item.label}
              </a>
            ))}
            <a href="#contact" onClick={() => setOpen(false)}>
              <Button className="w-full" variant="gradient">
                Request Quote
              </Button>
            </a>
          </div>
        </div>
      ) : null}
    </header>
  );
}
