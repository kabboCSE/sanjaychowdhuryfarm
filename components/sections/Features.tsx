import Image from "next/image";
import {
  BadgeIndianRupee,
  Calendar,
  Clock,
  PackageCheck,
  ShieldCheck,
  Sprout,
  Utensils,
  Wheat,
} from "lucide-react";
import { FEATURES } from "@/lib/content";
import { SectionTitle } from "@/components/ui/SectionTitle";

const ICON_MAP = {
  Wheat,
  Clock,
  Sprout,
  BadgeIndianRupee,
  Utensils,
  Calendar,
  PackageCheck,
  ShieldCheck,
};

export function Features() {
  return (
    <section
      id="features"
      className="border-y border-[var(--border)] bg-[var(--surface-alt)] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle
          badge="বিশেষ বৈশিষ্ট্য ও সুবিধা"
          title="ইন্ডিয়ান সম্পা কাটারির অনন্য গুণাবলী"
          subtitle="অধিক ফলন, উন্নত মান ও বেশি বাজারদামের নিখুঁত সমন্বয় — বোরো মৌসুমের কৃষকদের নির্ভরতার প্রতীক।"
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((feature) => {
            const Icon = ICON_MAP[feature.icon];
            return (
              <div
                key={feature.title}
                className="group rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-[var(--primary)]/50 hover:shadow-md"
              >
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--primary)]/12 text-[var(--primary)] transition-colors group-hover:bg-[var(--primary)] group-hover:text-white dark:group-hover:text-[#0F1A12]">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-bold text-[var(--foreground)]">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Highlight Banner with font-2.jpeg */}
        <div className="mt-12 overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface)] shadow-md">
          <div className="grid items-center md:grid-cols-12">
            <div className="relative h-64 w-full md:col-span-5 md:h-full md:min-h-[300px]">
              <Image
                src="/images/font-2.jpeg"
                alt="সোনালি ধানক্ষেতে ইন্ডিয়ান সম্পা কাটারি ফাউন্ডেশন সিড"
                fill
                sizes="(max-width: 768px) 100vw, 42vw"
                className="object-cover"
              />
            </div>
            <div className="p-6 sm:p-8 md:col-span-7 lg:p-10">
              <span className="inline-block rounded-full bg-[#C9A227]/20 px-3 py-1 text-xs font-bold text-[#9A7812] dark:text-[#E0B84A]">
                ১০০% ফলনের নিশ্চয়তা
              </span>
              <h3 className="mt-3 text-2xl font-bold text-[var(--foreground)] sm:text-3xl">
                কম খরচে বিঘা প্রতি ৩৫–৪০ মণ সোনালি ফসল
              </h3>
              <p className="mt-3 text-base text-[var(--muted)]">
                বিঘা প্রতি মাত্র ৩ কেজি বীজেই সুস্থ ও সবল চারা তৈরি হয়। ১৩০ দিনের
                মধ্যেই পরিপক্ব ধান ঘরে ওঠে এবং চালের চমৎকার মানের কারণে বাজারে প্রতি
                মণে ৪০০ টাকা পর্যন্ত বাড়তি মুনাফা নিশ্চিত হয়।
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href="#cultivation"
                  className="inline-flex min-h-[44px] items-center rounded-xl bg-[var(--primary)] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--primary-hover)] dark:text-[#0F1A12]"
                >
                  চাষের নিয়মাবলী দেখুন
                </a>
                <a
                  href="#authenticity"
                  className="inline-flex min-h-[44px] items-center rounded-xl border border-[var(--border)] bg-[var(--surface-alt)] px-5 py-2.5 text-sm font-semibold text-[var(--foreground)] transition-colors hover:border-[var(--primary)]"
                >
                  আসল বীজ চিনুন
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
