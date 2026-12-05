import Image from "next/image";
import { personal } from "@/data/personal";
import PantherSilhouette from "@/components/PantherSilhouette";

export function Hero() {
  return (
    <section
      id="top"
      className="pt-12 sm:pt-16 pb-16 px-6 sm:px-8 lg:px-12 max-w-6xl mx-auto w-full bg-[--color-bg] text-[--color-ink]"
    >
      <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Left Column (7 cols): Display Title, Lead, Button, Metrics */}
        <div className="lg:col-span-7 space-y-6">
          <h1 className="motion-step-1 font-['Young_Serif',serif] text-5xl sm:text-6xl lg:text-7xl text-[--color-ink] leading-[1.05] tracking-tight">
            Systems & Invariants.
          </h1>

          <p className="motion-step-2 text-lg sm:text-xl text-[--color-muted] leading-relaxed max-w-[54ch]">
            Undergraduate engineer at {personal.college} with a {personal.cgpa} cumulative GPA and a perfect 10.0 in Semester 1. Focused on natural language pipelines, developer tooling protocols, and algorithmic problem solving in modern C++ and TypeScript.
          </p>

          {/* Primary Action Button (clearly in first fold across all screen sizes) */}
          <div className="motion-step-3 flex flex-wrap items-center gap-4 pt-1">
            <a
              href="#work"
              className="btn-primary px-6 py-3.5 rounded text-base font-semibold transition-colors duration-150 inline-flex items-center min-h-[44px]"
            >
              Explore Projects
            </a>

            <a
              href={`mailto:${personal.email}`}
              className="px-5 py-3 rounded bg-[--color-field] text-[--color-ink] hover:bg-[--color-field-hover] hover:text-[--color-accent] transition-colors duration-150 text-base font-medium min-h-[44px] inline-flex items-center"
            >
              Send Direct Note
            </a>
          </div>

          {/* Performance Metrics */}
          <div className="motion-step-4 grid grid-cols-2 sm:grid-cols-4 gap-3 pt-3">
            <div className="p-4 rounded bg-[--color-field-elevated]">
              <div className="font-['Young_Serif',serif] text-2xl text-[--color-ink]">
                {personal.cgpa}
              </div>
              <div className="text-sm text-[--color-muted] mt-1">
                Overall CGPA
              </div>
            </div>

            <div className="p-4 rounded bg-[--color-field-elevated]">
              <div className="font-['Young_Serif',serif] text-2xl text-[--color-ink]">
                {personal.sem1}
              </div>
              <div className="text-sm text-[--color-muted] mt-1">
                Sem 1 SGPA
              </div>
            </div>

            <div className="p-4 rounded bg-[--color-field-elevated]">
              <div className="font-['Young_Serif',serif] text-2xl text-[--color-ink]">
                {personal.sem2}
              </div>
              <div className="text-sm text-[--color-muted] mt-1">
                Sem 2 SGPA
              </div>
            </div>

            <div className="p-4 rounded bg-[--color-field-elevated]">
              <div className="font-['Young_Serif',serif] text-2xl text-[--color-ink]">
                C++ & TS
              </div>
              <div className="text-sm text-[--color-muted] mt-1">
                Core Tooling
              </div>
            </div>
          </div>
        </div>

        {/* Right Column (5 cols): Hero Architectural Image + Panther Accent */}
        <div className="motion-step-5 lg:col-span-5 space-y-3">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg bg-[--color-field-elevated]">
            <Image
              src="/assets/chandigarh-secretariat.jpg"
              alt="Concrete brutalist facade of the Chandigarh Secretariat in India"
              fill
              priority
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 480px"
            />
            <PantherSilhouette className="absolute top-4 left-4 w-6 h-6 opacity-70" />
          </div>
          <div className="text-sm text-[--color-muted]">
            Chandigarh Secretariat structure. Engineering built on enduring foundations.
          </div>
        </div>
      </div>
    </section>
  );
}
