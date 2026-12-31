import Image from "next/image";
import { AlertTriangle, BadgeCheck, ShieldAlert } from "lucide-react";
import { AUTHENTICITY_CHECKS } from "@/lib/content";
import { SectionTitle } from "@/components/ui/SectionTitle";

export function Authenticity() {
  return (
    <section
      id="authenticity"
      className="border-y border-[var(--border)] bg-[var(--surface-alt)] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle
          badge="নকল থেকে সাবধান"
          title="আসল ইন্ডিয়ান সম্পা কাটারি চেনার উপায়"
          subtitle="বাজারে নকল ও নিম্নমানের বীজ থেকে বাঁচতে কেনার আগে প্যাকেটের প্রতিটি চিহ্ন ভালোভাবে যাচাই করুন।"
        />

        {/* Warning Banner */}
        <div className="mb-10 flex flex-col items-start gap-3 rounded-2xl border border-[#C62828]/35 bg-[#C62828]/10 p-5 sm:flex-row sm:items-center dark:border-[#EF5350]/40 dark:bg-[#EF5350]/15">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#C62828] text-white dark:bg-[#EF5350] dark:text-[#0F1A12]">
            <AlertTriangle className="h-6 w-6" />
          </span>
          <div>
            <h3 className="text-base font-bold text-[#B71C1C] dark:text-[#FF8A80]">
              সতর্কবার্তা: নকল বীজে প্রতারিত হবেন না!
            </h3>
            <p className="mt-0.5 text-sm text-[var(--foreground)]/85">
              আসল ইন্ডিয়ান সম্পা কাটারি শুধুমাত্র ২ কেজির সিলগালা প্যাকেটে (₹৩৫৫)
              পাওয়া যায়। কেনার আগে ব্যাচ নম্বর, উৎপাদন ও মেয়াদের তারিখ এবং
              অনুমোদিত পরিবেশকের তথ্য নিশ্চিত করুন।
            </p>
          </div>
        </div>

        <div className="grid items-center gap-10 lg:grid-cols-12">
          {/* Checklist */}
          <div className="space-y-4 lg:col-span-7">
            {AUTHENTICITY_CHECKS.map((item, idx) => (
              <div
                key={item.title}
                className="flex items-start gap-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-xs transition-colors hover:border-[var(--primary)]/50"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--primary)]/12 font-bold text-[var(--primary)]">
                  <BadgeCheck className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-base font-bold text-[var(--foreground)]">
                    {idx + 1}. {item.title}
                  </h4>
                  <p className="mt-1 text-sm text-[var(--muted)]">{item.detail}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Back of Packet Image */}
          <div className="lg:col-span-5">
            <div className="mx-auto max-w-md overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-3 shadow-xl">
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl">
                <Image
                  src="/images/back.jpg"
                  alt="ইন্ডিয়ান সম্পা কাটারি প্যাকেটের পেছনের অংশ — ব্যাচ নম্বর ও মেয়াদ"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
              <div className="mt-3 flex items-center gap-2 rounded-xl bg-[var(--surface-alt)] px-4 py-2.5 text-xs font-semibold text-[var(--foreground)]">
                <ShieldAlert className="h-4 w-4 shrink-0 text-[#C62828] dark:text-[#EF5350]" />
                <span>প্যাকেটের পেছনে Batch No., Mfg. Date ও Exp. Date যাচাই করুন</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
