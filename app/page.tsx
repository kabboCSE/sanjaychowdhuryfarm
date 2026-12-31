import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { HeroCarousel } from "@/components/sections/HeroCarousel";
import { About } from "@/components/sections/About";
import { Features } from "@/components/sections/Features";
import { YieldSpecs } from "@/components/sections/YieldSpecs";
import { Authenticity } from "@/components/sections/Authenticity";
import { VideoSection } from "@/components/sections/VideoSection";
import { Cultivation } from "@/components/sections/Cultivation";
import { Gallery } from "@/components/sections/Gallery";
import { FAQ } from "@/components/sections/FAQ";
import { Contact } from "@/components/sections/Contact";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <HeroCarousel />
        <About />
        <Features />
        <YieldSpecs />
        <Authenticity />
        <VideoSection />
        <Cultivation />
        <Gallery />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
