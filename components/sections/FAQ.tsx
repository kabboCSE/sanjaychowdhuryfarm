"use client";

import * as React from "react";
import { ChevronDown } from "lucide-react";
import { FAQ_ITEMS } from "@/lib/content";
import { SectionTitle } from "@/components/ui/SectionTitle";

export function FAQ() {
  const [openIndex, setOpenIndex] = React.useState<number | null>(0);

  return (
    <section
      id="faq"
      className="border-y border-[var(--border)] bg-[var(--surface-alt)] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <SectionTitle
          badge="সচরাচর জিজ্ঞাসা (FAQ)"
          title="কৃষক ও ডিলারদের সাধারণ প্রশ্নোত্তর"
          subtitle="ইন্ডিয়ান সম্পা কাটারি ধান বীজ সম্পর্কে গুরুত্বপূর্ণ প্রশ্নগুলোর সহজ উত্তর।"
        />

        <div className="space-y-3">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.question}
                className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-xs transition-colors"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex min-h-[56px] w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left sm:px-6"
                >
                  <span className="text-base font-bold text-[var(--foreground)]">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-[var(--primary)] transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="border-t border-[var(--border)] bg-[var(--surface-alt)]/50 px-5 py-4 text-sm leading-relaxed text-[var(--muted)] sm:px-6 sm:text-base">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
