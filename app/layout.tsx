import type { Metadata } from "next";
import { Noto_Sans_Bengali } from "next/font/google";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { SITE_INFO } from "@/lib/content";
import "./globals.css";

const notoSansBengali = Noto_Sans_Bengali({
  subsets: ["bengali", "latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-noto-sans-bengali",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://sanjaychowdhuryfarm.com"),
  title: "FARM : M/S. SANJAY CHOWDHURY | ইন্ডিয়ান সম্পা কাটারি ধান বীজ",
  description:
    "FARM : M/S. SANJAY CHOWDHURY — আসল ইন্ডিয়ান সম্পা কাটারি (Indian Sompa Katary) ফাউন্ডেশন সিড। বোরো মৌসুমে ১৩০ দিনে বিঘা প্রতি ৩৫–৪০ মণ বাম্পার ফলন। ২ কেজি প্যাকেট ₹৩৫৫।",
  keywords: [
    "FARM : M/S. SANJAY CHOWDHURY",
    "ইন্ডিয়ান সম্পা কাটারি",
    "Indian Sompa Katary",
    "সম্পা কাটারি ধান বীজ",
    "বোরো ধান বীজ",
    "আসল ভারতীয় ধানের বীজ",
    "বেলঘরিয়া কলকাতা ধান বীজ",
  ],
  openGraph: {
    title: "FARM : M/S. SANJAY CHOWDHURY | ইন্ডিয়ান সম্পা কাটারি ধান বীজ",
    description:
      "বোরো মৌসুমের সেরা জাত — বিঘা প্রতি ৩৫–৪০ মণ বাম্পার ফলন, ১৩০ দিনে ফসল, ২ কেজি অরিজিনাল প্যাকেট ₹৩৫৫।",
    type: "website",
    locale: "bn_IN",
    images: [
      {
        url: "/images/hero.jpeg",
        width: 1200,
        height: 675,
        alt: "ইন্ডিয়ান সম্পা কাটারি — FARM : M/S. SANJAY CHOWDHURY",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "FARM : M/S. SANJAY CHOWDHURY | ইন্ডিয়ান সম্পা কাটারি",
    description:
      "১০০% আসল ভারতীয় ধানের বীজ — বিঘা প্রতি ৩৫–৪০ মণ ফলন · ২ কেজি প্যাকেট ₹৩৫৫।",
    images: ["/images/hero.jpeg"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "LocalBusiness",
      name: SITE_INFO.distributor.name,
      description: SITE_INFO.distributor.descriptionEn,
      address: {
        "@type": "PostalAddress",
        streetAddress: "Kingshuk Tower, Room No-B, 1st Floor, 4/1 M.B Road, Belghoria",
        addressLocality: "Kolkata",
        addressRegion: "West Bengal",
        postalCode: "700056",
        addressCountry: "IN",
      },
    },
    {
      "@type": "Product",
      name: "Indian Sompa Katary Foundation Paddy Seed (2 kg)",
      alternateName: "ইন্ডিয়ান সম্পা কাটারি ধানের বীজ",
      description:
        "100% original Indian Sompa Katary high-yielding Boro paddy seed. 35-40 maund per bigha yield in 130 days.",
      image: "/images/font-3.jpeg",
      brand: {
        "@type": "Brand",
        name: SITE_INFO.brandTitle,
      },
      offers: {
        "@type": "Offer",
        priceCurrency: "INR",
        price: SITE_INFO.priceNumeric,
        availability: "https://schema.org/InStock",
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="bn" suppressHydrationWarning className={notoSansBengali.variable}>
      <body className="antialiased selection:bg-[#2E7D32] selection:text-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
