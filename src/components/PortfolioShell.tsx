"use client";

import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { HeroAbout } from "@/components/HeroAbout";
import { ProjectsSection } from "@/components/ProjectsSection";
import { StackSection } from "@/components/StackSection";
import { AcademicSection } from "@/components/AcademicSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { ResumeDialog } from "@/components/ResumeDialog";

export function PortfolioShell() {
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <div id="top" className="min-h-[100dvh] flex flex-col bg-[var(--paper)] text-[var(--ink)]">
      <Navbar onOpenResume={() => setResumeOpen(true)} />
      <main id="main-content" className="flex-1">
        <HeroAbout onOpenResume={() => setResumeOpen(true)} />
        <ProjectsSection />
        <StackSection />
        <AcademicSection />
        <ContactSection />
      </main>
      <Footer />
      <ResumeDialog open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}
