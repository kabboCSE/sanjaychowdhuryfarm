"use client";

import * as React from "react";
import { Menu, Wheat, X } from "lucide-react";
import { NAV_LINKS, SITE_INFO } from "@/lib/content";
import { ThemeToggle } from "./ThemeToggle";

export function Header() {
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  React.useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-200 ${
        scrolled
          ? "border-b border-[var(--border)] bg-[var(--background)]/95 shadow-sm backdrop-blur-md"
          : "border-b border-transparent bg-[var(--background)]/90 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand */}
        <a
          href="#home"
          className="flex min-w-0 items-center gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] rounded-lg"
        >
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#2E7D32] to-[#1B5E20] text-[#F5D061] shadow-sm dark:from-[#4CAF50] dark:to-[#2E7D32] dark:text-[#0F1A12]">
            <Wheat className="h-5 w-5" />
          </span>
          <div className="min-w-0">
            <span className="block truncate text-sm font-bold tracking-tight text-[var(--foreground)] sm:text-base">
              {SITE_INFO.brandTitle}
            </span>
            <span className="block truncate text-xs font-medium text-[var(--primary)]">
              ইন্ডিয়ান সম্পা কাটারি · আসল ধান বীজ
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav aria-label="প্রধান নেভিগেশন" className="hidden items-center gap-1 xl:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-lg px-3 py-2 text-sm font-medium text-[var(--foreground)]/85 transition-colors hover:bg-[var(--surface-alt)] hover:text-[var(--primary)]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <a
            href="#specs"
            className="hidden items-center rounded-full bg-[#C62828] px-3.5 py-1.5 text-xs font-semibold text-white shadow-sm transition-transform hover:scale-[1.02] hover:bg-[#B71C1C] sm:inline-flex dark:bg-[#EF5350] dark:text-[#0F1A12]"
          >
            ২ কেজি · ₹৩৫৫
          </a>
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "মেনু বন্ধ করুন" : "মেনু খুলুন"}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)] xl:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[var(--border)] bg-[var(--background)] px-4 pb-6 pt-3 shadow-lg xl:hidden">
          <nav aria-label="মোবাইল নেভিগেশন" className="grid grid-cols-2 gap-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2.5 text-sm font-medium text-[var(--foreground)] transition-colors hover:border-[var(--primary)] hover:text-[var(--primary)]"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="mt-4 flex items-center justify-between rounded-xl bg-[var(--surface-alt)] px-4 py-3 text-sm">
            <span className="font-semibold text-[var(--foreground)]">
              ২ কেজি অরিজিনাল প্যাক
            </span>
            <span className="font-bold text-[#C62828] dark:text-[#EF5350]">₹৩৫৫</span>
          </div>
        </div>
      )}
    </header>
  );
}
