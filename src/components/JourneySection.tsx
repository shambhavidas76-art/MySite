"use client";

import { personal } from "@/data/personal";

export function JourneySection() {
  return (
    <section
      id="about"
      className="py-20 px-6 sm:px-8 lg:px-12 max-w-6xl mx-auto w-full bg-[--color-bg] text-[--color-ink]"
    >
      <div className="space-y-3 mb-10">
        <h2 className="font-['Young_Serif',serif] text-3xl sm:text-4xl text-[--color-ink]">
          My Journey
        </h2>
        <p className="text-base sm:text-lg text-[--color-muted] max-w-[58ch]">
          From first algorithms to shipped projects, the path of an engineer who cares about what lies beneath.
        </p>
      </div>

      <div className="space-y-4">
        {/* Timeline journey */}
        <div className="space-y-6">
          {/* Past */}
          <div className="lg:grid lg:grid-cols-2 gap-8 items-start">
            <div className="lg:col-span-1 space-y-4">
              <div className="p-4 rounded bg-[--color-field-elevated] space-y-2">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-[--color-accent] flex items-center justify-center font-['Young_Serif',serif] text-[--color-accent-ink] text-lg font-bold">
                    2022
                  </div>
                  <span className="text-sm text-[--color-muted]">High School</span>
                </div>
                <p className="text-base text-[--color-ink]">
                  Discovered problem-solving through logic puzzles and basic programming.
                </p>
              </div>

              <div className="p-4 rounded bg-[--color-field-elevated] space-y-2">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-[--color-accent] flex items-center justify-center font-['Young_Serif',serif] text-[--color-accent-ink] text-lg font-bold">
                    2023
                  </div>
                  <span className="text-sm text-[--color-muted]">SRM University</span>
                </div>
                <p className="text-base text-[--color-ink]">
                  Started computer science fundamentals, data structures, and C++.
                </p>
              </div>
            </div>

            {/* Visual timeline connector */}
            <div className="lg:col-span-1 flex items-center justify-center pt-6">
              <div className="w-1 h-12 rounded-full bg-[--color-accent]"></div>
            </div>
          </div>

          {/* Present */}
          <div className="lg:grid lg:grid-cols-2 gap-8 items-start">
            <div className="lg:col-span-1 space-y-4">
              <div className="p-4 rounded bg-[--color-field-elevated] space-y-2">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-[--color-accent] flex items-center justify-center font-['Young_Serif',serif] text-[--color-accent-ink] text-lg font-bold">
                    2024
                  </div>
                  <span className="text-sm text-[--color-muted]">Current</span>
                </div>
                <p className="text-base text-[--color-ink]">
                  Building full-stack applications, exploring NLP pipelines, and diving into developer tooling protocols.
                </p>
              </div>

              <div className="p-4 rounded bg-[--color-field-elevated] space-y-2">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-[--color-accent] flex items-center justify-center font-['Young_Serif',serif] text-[--color-accent-ink] text-lg font-bold">
                    Ongoing
                  </div>
                  <span className="text-sm text-[--color-muted]">Projects</span>
                </div>
                <p className="text-base text-[--color-ink]">
                  Tone Sentiment Analyzer, NitroStack exploration, and continuous DSA practice in C++.
                </p>
              </div>
            </div>

            {/* Visual timeline connector */}
            <div className="lg:col-span-1 flex items-center justify-center pt-6">
              <div className="w-1 h-12 rounded-full bg-[--color-accent]"></div>
            </div>
          </div>

          {/* Future */}
          <div className="lg:grid lg:grid-cols-2 gap-8 items-start">
            <div className="lg:col-span-1 space-y-4">
              <div className="p-4 rounded bg-[--color-field-elevated] space-y-2">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-[--color-accent] flex items-center justify-center font-['Young_Serif',serif] text-[--color-accent-ink] text-lg font-bold">
                    2025 &
                  </div>
                  <span className="text-sm text-[--color-muted]">Beyond</span>
                </div>
                <p className="text-base text-[--color-ink]">
                  Internships, research collaborations, and systems that last. Looking for environments that care about foundational correctness and technical depth.
                </p>
              </div>
            </div>

            {/* Empty space for balance */}
            <div className="lg:col-span-1 h-12" />
          </div>
        </div>
      </div>
    </section>
  );
}