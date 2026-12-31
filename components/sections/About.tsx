import Image from "next/image";
import { Award, Building2, CheckCircle2, Sprout } from "lucide-react";
import { SITE_INFO } from "@/lib/content";
import { SectionTitle } from "@/components/ui/SectionTitle";

export function About() {
  return (
    <section id="about" className="py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Image Column */}
          <div className="relative lg:col-span-5">
            <div className="relative mx-auto max-w-md overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-3 shadow-xl">
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl">
                <Image
                  src="/images/font.jpg"
                  alt="ইন্ডিয়ান সম্পা কাটারি আসল ২ কেজি প্যাকেট"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
              <div className="mt-3 flex items-center justify-between rounded-xl bg-[var(--surface-alt)] px-4 py-2.5 text-sm">
                <span className="font-semibold text-[var(--primary)]">
                  ফাউন্ডেশন সিড ভ্যারাইটি
                </span>
                <span className="font-bold text-[#C62828] dark:text-[#EF5350]">
                  ২ কেজি · ₹৩৫৫
                </span>
              </div>
            </div>
          </div>

          {/* Content Column */}
          <div className="lg:col-span-7">
            <SectionTitle
              badge="প্রোডাক্ট পরিচিতি"
              title="কেন কৃষকদের প্রথম পছন্দ ইন্ডিয়ান সম্পা কাটারি?"
              align="left"
            />

            <div className="space-y-4 text-base text-[var(--muted)] sm:text-lg">
              <p>
                <strong className="text-[var(--foreground)]">
                  ইন্ডিয়ান সম্পা কাটারি (Indian Sompa Katary)
                </strong>{" "}
                হলো বোরো মৌসুমের অত্যন্ত উচ্চ ফলনশীল ও বাছাইকৃত আসল ভারতীয় ধানের বীজ।
                এর চাল হয় চিকন, মসৃণ এবং রান্নার পর ভাত হয় অত্যন্ত ঝরঝরে ও সুস্বাদু —
                ফলে বাজারে যেকোনো সাধারণ কাটারির তুলনায়{" "}
                <strong className="text-[var(--primary)]">
                  মণে ৪০০ টাকা বেশি বাজারমূল্য
                </strong>{" "}
                পাওয়া যায়।
              </p>
              <p>
                মাত্র{" "}
                <strong className="text-[var(--foreground)]">১৩০ দিনে</strong> ফসল
                ঘরে ওঠে এবং সঠিক পরিচর্যায় বিঘা প্রতি{" "}
                <strong className="text-[var(--foreground)]">
                  ৩৫ থেকে ৪০ মণ
                </strong>{" "}
                বাম্পার ফলনের ১০০% গ্যারান্টি রয়েছে। বিঘা প্রতি মাত্র ৩ কেজি বীজ
                লাগায় চাষের খরচও থাকে হাতের নাগালে।
              </p>
            </div>

            {/* Key Highlights */}
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {[
                "১০০% অঙ্কুরোদগম সম্পন্ন বাছাই করা বীজ",
                "বোরো মৌসুমে বিঘা প্রতি ৩৫–৪০ মণ ফলন",
                "ভাত হয় ঝরঝরে, মসৃণ ও সুস্বাদু",
                "Export Quality — A Product of India",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-2.5 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3.5 shadow-xs"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[var(--primary)]" />
                  <span className="text-sm font-medium text-[var(--foreground)]">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            {/* About Farm Box */}
            <div className="mt-7 rounded-2xl border border-[var(--primary)]/25 bg-[var(--surface-alt)] p-5">
              <div className="flex items-start gap-3.5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--primary)]/15 text-[var(--primary)]">
                  <Building2 className="h-5 w-5" />
                </span>
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-base font-bold text-[var(--foreground)]">
                      {SITE_INFO.distributor.name}
                    </h3>
                    <span className="inline-flex items-center gap-1 rounded-full bg-[var(--primary)]/15 px-2.5 py-0.5 text-xs font-semibold text-[var(--primary)]">
                      <Award className="h-3 w-3" /> অনুমোদিত পরিবেশক
                    </span>
                  </div>
                  <p className="text-sm text-[var(--muted)]">
                    {SITE_INFO.distributor.descriptionBn}
                  </p>
                  <p className="flex items-center gap-1.5 text-xs font-medium text-[var(--primary)]">
                    <Sprout className="h-3.5 w-3.5" />
                    পূর্ব ভারতের জন্য গবেষণা, উৎপাদন, প্রক্রিয়াজাতকরণ ও প্যাকিং
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
