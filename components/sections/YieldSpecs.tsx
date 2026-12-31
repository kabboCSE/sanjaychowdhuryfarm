import Image from "next/image";
import { Check, Package, PhoneCall, Sparkles } from "lucide-react";
import { HIGHLIGHT_STATS, SITE_INFO, SPECIFICATIONS } from "@/lib/content";
import { SectionTitle } from "@/components/ui/SectionTitle";

export function YieldSpecs() {
  return (
    <section id="specs" className="py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle
          badge="ফলন, কারিগরি তথ্য ও মূল্য"
          title="এক নজরে ইন্ডিয়ান সম্পা কাটারি"
          subtitle="সঠিক তথ্য জেনে চাষ করুন — বোরো মৌসুমে নিশ্চিত বাম্পার ফলন ও সেরা বাজারমূল্য।"
        />

        {/* Highlight Stats */}
        <div className="mb-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {HIGHLIGHT_STATS.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 text-center shadow-xs transition-all hover:border-[var(--primary)]/50 hover:shadow-md"
            >
              <p className="text-xs font-semibold text-[var(--muted)]">
                {stat.label}
              </p>
              <p className="mt-2 text-2xl font-extrabold text-[var(--primary)] sm:text-3xl">
                {stat.value}
              </p>
              <p className="mt-1 text-xs font-medium text-[#9A7812] dark:text-[#E0B84A]">
                {stat.sub}
              </p>
            </div>
          ))}
        </div>

        {/* Spec Table + Price Card */}
        <div className="grid items-start gap-8 lg:grid-cols-12">
          {/* Specification Table */}
          <div className="overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface)] shadow-sm lg:col-span-7">
            <div className="border-b border-[var(--border)] bg-[var(--surface-alt)] px-6 py-4">
              <h3 className="text-lg font-bold text-[var(--foreground)]">
                বিস্তারিত কারিগরি তথ্য (Specification)
              </h3>
            </div>
            <div className="divide-y divide-[var(--border)]">
              {SPECIFICATIONS.map((row) => (
                <div
                  key={row.label}
                  className="grid grid-cols-1 gap-1 px-6 py-3.5 sm:grid-cols-12 sm:gap-4"
                >
                  <dt className="text-sm font-semibold text-[var(--muted)] sm:col-span-5">
                    {row.label}
                  </dt>
                  <dd className="text-sm font-semibold text-[var(--foreground)] sm:col-span-7">
                    {row.value}
                  </dd>
                </div>
              ))}
            </div>
          </div>

          {/* Featured Price Card with font-3.jpeg */}
          <div className="overflow-hidden rounded-3xl border-2 border-[var(--primary)]/40 bg-[var(--surface)] shadow-xl lg:sticky lg:top-24 lg:col-span-5">
            <div className="relative h-64 w-full sm:h-72">
              <Image
                src="/images/font-3.jpeg"
                alt="ইন্ডিয়ান সম্পা কাটারি ২ কেজি অরিজিনাল প্যাকেট ও ধানের বীজ"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
              <div className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-[#2E7D32] px-3 py-1 text-xs font-bold text-white shadow-md">
                <Sparkles className="h-3.5 w-3.5 text-[#F6D56B]" />
                অরিজিনাল ফাউন্ডেশন সিড
              </div>
              <div className="absolute bottom-4 right-4 rounded-2xl bg-[#C62828] px-4 py-2 text-right text-white shadow-lg">
                <span className="block text-[11px] font-medium opacity-90">
                  প্রতি ২ কেজি প্যাকেট
                </span>
                <span className="text-2xl font-extrabold leading-none">
                  {SITE_INFO.price}
                </span>
              </div>
            </div>

            <div className="p-6">
              <div className="flex items-center gap-2 text-xs font-semibold text-[var(--primary)]">
                <Package className="h-4 w-4" />
                <span>শুধুমাত্র ২ কেজির সিলগালা প্যাকেটে উপলব্ধ</span>
              </div>

              <h3 className="mt-2 text-2xl font-bold text-[var(--foreground)]">
                {SITE_INFO.productName}
              </h3>
              <p className="text-sm text-[var(--muted)]">
                {SITE_INFO.brandTitle}
              </p>

              <ul className="mt-5 space-y-2.5 text-sm">
                {[
                  "বোরো মৌসুমের জন্য বিশেষভাবে উপযোগী",
                  "১৩০ দিনে ফসল — বিঘা প্রতি ৩৫–৪০ মণ গড় ফলন",
                  "বিঘা প্রতি মাত্র ৩ কেজি বীজ প্রয়োজন",
                  "বাজারে যেকোনো কাটারির চেয়ে মণে ৪০০ টাকা বেশি দাম",
                ].map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--primary)]/15 text-[var(--primary)]">
                      <Check className="h-3.5 w-3.5" />
                    </span>
                    <span className="text-[var(--foreground)]">{point}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className="mt-6 flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#2E7D32] px-6 py-3 text-base font-bold text-white shadow-md transition-all hover:bg-[#1B5E20] dark:bg-[#4CAF50] dark:text-[#0F1A12] dark:hover:bg-[#66BB6A]"
              >
                <PhoneCall className="h-4 w-4" />
                অর্ডার / পরিবেশকের সাথে যোগাযোগ করুন
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
