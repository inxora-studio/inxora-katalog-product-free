import type { Metadata } from "next";
import business from "@/config/business.json";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Hero } from "@/components/sections/hero";
import { Marquee } from "@/components/sections/marquee";
import { NewArrivals } from "@/components/sections/new-arrivals";
import { FeatureBanner } from "@/components/sections/feature-banner";
import { Favorites } from "@/components/sections/favorites";
import { Lookbook } from "@/components/sections/lookbook";
import { Benefits } from "@/components/sections/benefits";
import { Testimonials } from "@/components/sections/testimonials";
import { Faq } from "@/components/sections/faq";
import { ContactSection } from "@/components/sections/contact";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  title: { absolute: `${business.name} · ${business.tagline}` },
};

export default function HomePage() {
  return (
    <>
      <Header />
      <main id="main-content" data-page-region>
        <Hero />
        <Marquee />
        <NewArrivals />
        <FeatureBanner />
        <Favorites />
        <Lookbook />
        <Benefits />
        <Testimonials />
        <Faq />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
