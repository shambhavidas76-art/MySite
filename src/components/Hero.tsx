import Image from "next/image";
import { personal } from "@/data/personal";

export function Hero() {
  return (
    <section
      id="top"
      className="pt-12 sm:pt-16 pb-16 px-6 sm:px-8 lg:px-12 max-w-6xl mx-auto w-full"
    >
      <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Left Column (7 cols): Display Title, Lead, Button, Metrics */}
        <div className="lg:col-span-7 space-y-6">
          <h1 className="motion-step-1 font-['Young_Serif',serif] text-5xl sm:text-6xl lg:text-7xl text-white leading-[1.05] tracking-tight">
            Systems & Invariants.
          </h1>

          <p className="motion-step-2 text-lg sm:text-xl text-[#ffffff] leading-relaxed max-w-[54ch]">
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
              className="px-5 py-3 rounded bg-[#23111f] text-white hover:bg-[#2b1526] hover:text-[#ff488b] transition-colors duration-150 text-base font-medium min-h-[44px] inline-flex items-center"
            >
              Send Direct Note
            </a>
          </div>

          {/* Performance Metrics */}
          <div className="motion-step-4 grid grid-cols-2 sm:grid-cols-4 gap-3 pt-3">
            <div className="p-4 rounded bg-[#170b13]">
              <div className="font-['Young_Serif',serif] text-2xl text-white">
                {personal.cgpa}
              </div>
              <div className="text-sm text-[#a69aa3] mt-1">
                Overall CGPA
              </div>
            </div>

            <div className="p-4 rounded bg-[#170b13]">
              <div className="font-['Young_Serif',serif] text-2xl text-white">
                {personal.sem1}
              </div>
              <div className="text-sm text-[#a69aa3] mt-1">
                Sem 1 SGPA
              </div>
            </div>

            <div className="p-4 rounded bg-[#170b13]">
              <div className="font-['Young_Serif',serif] text-2xl text-white">
                {personal.sem2}
              </div>
              <div className="text-sm text-[#a69aa3] mt-1">
                Sem 2 SGPA
              </div>
            </div>

            <div className="p-4 rounded bg-[#170b13]">
              <div className="font-['Young_Serif',serif] text-2xl text-white">
                C++ & TS
              </div>
              <div className="text-sm text-[#a69aa3] mt-1">
                Core Tooling
              </div>
            </div>
          </div>
        </div>

        {/* Right Column (5 cols): Hero Architectural Image */}
        <div className="motion-step-5 lg:col-span-5 space-y-3">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg bg-[#170b13]">
            <Image
              src="/assets/chandigarh-secretariat.jpg"
              alt="Concrete brutalist facade of the Chandigarh Secretariat in India"
              fill
              priority
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 480px"
            />
          </div>
          <div className="text-sm text-[#a69aa3]">
            Chandigarh Secretariat structure. Engineering built on enduring foundations.
          </div>
        </div>
      </div>
    </section>
  );
}
