import { Building2, ExternalLink, MapPin, PackageCheck, ShieldCheck } from "lucide-react";
import { SITE_INFO } from "@/lib/content";
import { SectionTitle } from "@/components/ui/SectionTitle";

export function Contact() {
  return (
    <section id="contact" className="py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle
          badge="যোগাযোগ ও পরিবেশক"
          title="অনুমোদিত পরিবেশকের ঠিকানা"
          subtitle="আসল ইন্ডিয়ান সম্পা কাটারি ধান বীজ সংগ্রহ ও ডিলারশিপ তথ্যের জন্য সরাসরি যোগাযোগ করুন।"
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Distributor Info Card */}
          <div className="flex flex-col justify-between rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-md sm:p-8 lg:col-span-6">
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[var(--primary)] text-white shadow-sm dark:text-[#0F1A12]">
                  <Building2 className="h-6 w-6" />
                </span>
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[var(--primary)]">
                    অনুমোদিত পরিবেশক (Distributor)
                  </span>
                  <h3 className="mt-1 text-xl font-extrabold text-[var(--foreground)] sm:text-2xl">
                    {SITE_INFO.distributor.name}
                  </h3>
                </div>
              </div>

              <div className="space-y-2 rounded-2xl bg-[var(--surface-alt)] p-5 text-sm leading-relaxed text-[var(--muted)]">
                <p className="text-[var(--foreground)]">
                  {SITE_INFO.distributor.descriptionBn}
                </p>
                <p className="text-xs opacity-85">
                  {SITE_INFO.distributor.descriptionEn}
                </p>
              </div>

              {/* Address Block */}
              <div className="flex items-start gap-3.5 rounded-2xl border border-[var(--border)] p-5">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-[#C62828] dark:text-[#EF5350]" />
                <div className="space-y-1.5">
                  <h4 className="text-sm font-bold text-[var(--foreground)]">
                    অফিসের ঠিকানা
                  </h4>
                  <p className="text-base font-medium text-[var(--foreground)]">
                    {SITE_INFO.distributor.addressBn}
                  </p>
                  <p className="text-xs text-[var(--muted)]">
                    {SITE_INFO.distributor.addressEn}
                  </p>
                </div>
              </div>

              {/* Product Quick Reminder */}
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="flex items-center gap-2.5 rounded-xl bg-[var(--primary)]/10 px-4 py-3 text-sm font-semibold text-[var(--primary)]">
                  <PackageCheck className="h-5 w-5 shrink-0" />
                  <span>২ কেজি প্যাকেট — ₹৩৫৫</span>
                </div>
                <div className="flex items-center gap-2.5 rounded-xl bg-[#C9A227]/15 px-4 py-3 text-sm font-semibold text-[#9A7812] dark:text-[#E0B84A]">
                  <ShieldCheck className="h-5 w-5 shrink-0" />
                  <span>১০০% আসল ভারতীয় বীজ</span>
                </div>
              </div>
            </div>

            <div className="mt-7">
              <a
                href={SITE_INFO.distributor.mapDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[var(--primary)] px-6 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[var(--primary-hover)] sm:text-base dark:text-[#0F1A12]"
              >
                Google Maps-এ লোকেশন দেখুন
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Google Map Embed */}
          <div className="overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-2 shadow-md lg:col-span-6">
            <iframe
              title="FARM : M/S. SANJAY CHOWDHURY - Belghoria, Kolkata Location"
              src={SITE_INFO.distributor.mapEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-[360px] w-full rounded-2xl border-0 sm:h-[440px] lg:h-full lg:min-h-[460px]"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
}
