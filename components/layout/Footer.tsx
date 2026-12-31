"use client";

import * as React from "react";
import { ArrowUp, MapPin, Wheat } from "lucide-react";
import { NAV_LINKS, SITE_INFO } from "@/lib/content";

export function Footer() {
  const [showTop, setShowTop] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 450);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <footer className="border-t border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#2E7D32] to-[#1B5E20] text-[#F5D061] dark:from-[#4CAF50] dark:to-[#2E7D32] dark:text-[#0F1A12]">
                <Wheat className="h-5 w-5" />
              </span>
              <div>
                <p className="text-base font-bold">{SITE_INFO.brandTitle}</p>
                <p className="text-xs font-medium text-[var(--primary)]">
                  {SITE_INFO.productName} ({SITE_INFO.productNameEn})
                </p>
              </div>
            </div>
            <p className="text-sm text-[var(--muted)]">
              {SITE_INFO.distributor.descriptionBn}
            </p>
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface-alt)] px-3.5 py-1.5 text-xs font-semibold">
              <span className="text-[var(--primary)]">বোরো মৌসুম</span>
              <span>·</span>
              <span>২ কেজি প্যাক</span>
              <span>·</span>
              <span className="text-[#C62828] dark:text-[#EF5350]">₹৩৫৫</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-[var(--primary)]">
              দ্রুত লিংক
            </h3>
            <ul className="grid grid-cols-2 gap-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[var(--muted)] transition-colors hover:text-[var(--primary)]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Distributor Address */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-[var(--primary)]">
              পরিবেশকের ঠিকানা
            </h3>
            <div className="flex items-start gap-2.5 text-sm text-[var(--muted)]">
              <MapPin className="mt-1 h-4 w-4 shrink-0 text-[var(--primary)]" />
              <div className="space-y-1.5">
                <p className="font-semibold text-[var(--foreground)]">
                  {SITE_INFO.distributor.name}
                </p>
                <p>{SITE_INFO.distributor.addressBn}</p>
                <p className="text-xs opacity-80">
                  {SITE_INFO.distributor.addressEn}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-[var(--border)] pt-6 text-center text-xs text-[var(--muted)] sm:flex-row sm:text-left">
          <p>
            © ২০২৭ {SITE_INFO.brandTitle} — সর্বস্বত্ব সংরক্ষিত।
          </p>
          <p>
            আসল ইন্ডিয়ান সম্পা কাটারি · ফাউন্ডেশন সিড ভ্যারাইটি (A Product of India)
          </p>
        </div>
      </div>

      {/* Back to top button */}
      {showTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="উপরে যান"
          title="উপরে যান"
          className="fixed bottom-5 right-5 z-40 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-[#2E7D32] text-white shadow-lg transition-all hover:scale-105 hover:bg-[#1B5E20] dark:bg-[#4CAF50] dark:text-[#0F1A12]"
        >
          <ArrowUp className="h-5 w-5" />
        </button>
      )}
    </footer>
  );
}
