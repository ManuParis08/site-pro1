import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { ApprocheSection } from "@/components/ApprocheSection";
import { PrestationsGrid } from "@/components/PrestationsGrid";
import { DeroulementSection } from "@/components/DeroulementSection";
import { TarifsSection } from "@/components/TarifsSection";
import { FaqSection } from "@/components/FaqSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-surface text-ink">
      <Header />
      <main id="contenu-principal" className="flex-1">
        <Hero />
        <ApprocheSection />
        <PrestationsGrid />
        <DeroulementSection />
        <TarifsSection />
        <FaqSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
