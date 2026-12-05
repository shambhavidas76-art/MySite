"use client";

import { personal } from "@/data/personal";

export function HeroAbout() {
  return (
    <section
      id="about"
      className="pt-16 pb-12 px-6 sm:px-8 lg:px-12 max-w-6xl mx-auto w-full bg-[--color-bg] text-[--color-ink] relative"
    >
      <div className="flex flex-col items-center justify-center h-[80vh] w-full">
        <h1 className="motion-step-1 font-['Young_Serif',serif] text-5xl sm:text-6xl lg:text-7xl text-[--color-accent] leading-[1.05] tracking-tight text-center">
          {personal.name}
        </h1>

        <p className="motion-step-2 text-lg sm:text-xl text-[--color-muted] leading-relaxed max-w-[54ch] text-center">
          Undergraduate engineer focused on natural language pipelines, developer tooling protocols, and algorithmic problem solving in modern C++ and TypeScript.
        </p>

        <div className="motion-step-3 pt-6 text-center">
          <h2 className="font-['Young_Serif',serif] text-lg text-[--color-muted] uppercase tracking-wider mb-4">
            About Me
          </h2>
          <p className="text-base text-[--color-ink] leading-relaxed max-w-[50ch]">
            I'm {personal.name}, a second-year engineering student at {personal.college}. I'm passionate about writing correct code with solid invariants, and exploring the boundaries of what's possible with natural language processing and developer tooling. My journey started with curiosity about how things work, and today I'm obsessed with creating clean, performant software at the intersection of C++ and TypeScript.
          </p>
        </div>
      </div>
    </section>
  );
}