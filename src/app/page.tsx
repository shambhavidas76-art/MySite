import { Navbar } from "@/components/Navbar";
import { HeroAbout } from "@/components/HeroAbout";
import { ProjectsSection } from "@/components/ProjectsSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-[100svh] bg-[--color-bg] text-[--color-ink] selection:bg-[ff80ab] selection:text-[--color-ink]">
      <Navbar />
      <main className="flex-1 pt-16 max-w-6xl mx-auto px-6 sm:px-8 lg:px-12 position relative z-10 space-y-12">
        <HeroAbout />
        <ProjectsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}