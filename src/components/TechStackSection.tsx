"use client";

import { skillGroups } from "@/data/skills";

export function TechStackSection() {
  return (
    <section
      id="skills"
      className="py-20 px-6 sm:px-8 lg:px-12 max-w-6xl mx-auto w-full bg-[--color-bg] text-[--color-ink]"
    >
      <div className="space-y-3 mb-10">
        <h2 className="font-['Young_Serif',serif] text-3xl sm:text-4xl text-[--color-ink]">
          Tech Stack
        </h2>
        <p className="text-base sm:text-lg text-[--color-muted] max-w-[58ch]">
          Tools and technologies for building systems that last, from low-level protocols to full-stack interfaces.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {skillGroups.map((group) => (
          <div
            key={group.category}
            className="rounded-2xl overflow-hidden bg-[--color-field-elevated] border border-[--color-field-hover]"
          >
            {/* Category header */}
            <div className="p-5 border-b border-[--color-field-hover]">
              <h3 className="font-['Young_Serif',serif] text-lg text-[--color-ink]">
                {group.category}
              </h3>
            </div>

            {/* Skills grid */}
            <div className="p-5 space-y-4">
              {group.items.map((item) => (
                <div
                  key={item.name}
                  className="flex items-center gap-3 px-3 py-2 rounded bg-[--color-field] hover:bg-[--color-field-hover] transition-colors duration-150 cursor-pointer"
                >
                  <span className="text-base font-medium text-[--color-ink]">
                    {item.name}
                  </span>

                  <div className="w-8 h-8 rounded-full bg-[--color-accent-ink] text-[--color-accent] flex items-center justify-center text-xs font-bold">
                    {item.focus.split(" ")[0]}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}