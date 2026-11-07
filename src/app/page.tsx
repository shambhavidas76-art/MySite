import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { LedgerWork } from "@/components/LedgerWork";
import { TechnicalFoundations } from "@/components/TechnicalFoundations";
import { AcademicSection } from "@/components/AcademicSection";
import { Philosophy } from "@/components/Philosophy";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-[100svh] bg-[#0d060b] text-white flex flex-col selection:bg-[#ff488b] selection:text-[#0d060b]">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <LedgerWork />
        <TechnicalFoundations />
        <AcademicSection />
        <Philosophy />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
