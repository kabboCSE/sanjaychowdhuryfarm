import { BookOpen, CalendarClock, CheckCircle, Sprout } from "lucide-react";
import {
  CULTIVATION_STEPS,
  FERTILIZER_SCHEDULE,
  ORIGINAL_INSTRUCTIONS_VERBATIM,
} from "@/lib/content";
import { SectionTitle } from "@/components/ui/SectionTitle";

export function Cultivation() {
  return (
    <section
      id="cultivation"
      className="border-y border-[var(--border)] bg-[var(--surface-alt)] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle
          badge="সঠিক চাষাবাদ নির্দেশিকা"
          title="ইন্ডিয়ান সম্পা কাটারি চাষের নিয়মাবলী"
          subtitle="সর্বোচ্চ ফলন (বিঘায় ৩৫–৪০ মণ) পেতে নিচের প্রতিটি ধাপ সঠিকভাবে অনুসরণ করুন।"
        />

        {/* Step-by-step Cards */}
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {CULTIVATION_STEPS.map((item) => (
            <div
              key={item.step}
              className="relative flex flex-col rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-xs transition-all hover:border-[var(--primary)]/50 hover:shadow-md"
            >
              <div className="mb-3 flex items-center justify-between gap-2">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--primary)] text-sm font-extrabold text-white dark:text-[#0F1A12]">
                  {item.step}
                </span>
                <span className="rounded-full bg-[var(--surface-alt)] px-3 py-1 text-xs font-semibold text-[var(--primary)]">
                  {item.phase}
                </span>
              </div>
              <h3 className="text-lg font-bold text-[var(--foreground)]">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {/* Fertilizer & Spray Schedule + Verbatim Box */}
        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Fertilizer Schedule Table */}
          <div className="overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface)] shadow-sm lg:col-span-6">
            <div className="flex items-center gap-2.5 border-b border-[var(--border)] bg-[var(--primary)]/10 px-6 py-4">
              <CalendarClock className="h-5 w-5 text-[var(--primary)]" />
              <h3 className="text-lg font-bold text-[var(--foreground)]">
                সার ও ঔষধ প্রয়োগের সময়সূচি
              </h3>
            </div>
            <div className="divide-y divide-[var(--border)]">
              {FERTILIZER_SCHEDULE.map((row) => (
                <div
                  key={row.time}
                  className="flex flex-col gap-1 px-6 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
                >
                  <span className="inline-flex items-center gap-2 text-sm font-bold text-[var(--primary)]">
                    <Sprout className="h-4 w-4 shrink-0" />
                    {row.time}
                  </span>
                  <span className="text-sm font-medium text-[var(--foreground)] sm:text-right">
                    {row.action}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Verbatim Official Instructions */}
          <div className="flex flex-col justify-between rounded-3xl border-2 border-[#C9A227]/45 bg-[var(--surface)] p-6 shadow-sm sm:p-8 lg:col-span-6">
            <div>
              <div className="mb-4 flex items-center gap-2.5">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#C9A227]/20 text-[#9A7812] dark:text-[#E0B84A]">
                  <BookOpen className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-lg font-bold text-[var(--foreground)]">
                    সম্পূর্ণ নিয়মাবলী (এক নজরে)
                  </h3>
                  <p className="text-xs text-[var(--muted)]">
                    অফিসিয়াল চাষাবাদের নির্দেশিকা
                  </p>
                </div>
              </div>
              <p className="rounded-2xl bg-[var(--surface-alt)] p-5 text-sm leading-8 text-[var(--foreground)] sm:text-base">
                {ORIGINAL_INSTRUCTIONS_VERBATIM}
              </p>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-2 text-xs font-semibold text-[var(--primary)]">
              <CheckCircle className="h-4 w-4 shrink-0" />
              <span>
                সঠিক পরিচর্যায় বিঘা প্রতি ৩৫–৪০ মণ ফলন · ১৩০ দিনে ফসল · বিঘায় ৩ কেজি বীজ
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
