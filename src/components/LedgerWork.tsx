"use client";

import { useState } from "react";
import { projects, Project } from "@/data/projects";

export function LedgerWork() {
  const [selectedProject, setSelectedProject] = useState<Project>(projects[0]);

  return (
    <section
      id="work"
      className="py-20 px-6 sm:px-8 lg:px-12 max-w-6xl mx-auto w-full bg-[--color-bg] text-[--color-ink]"
    >
      <div className="space-y-3 mb-10">
        <h2 className="font-['Young_Serif',serif] text-3xl sm:text-4xl text-[--color-ink]">
          Selected Engineering Work
        </h2>
        <p className="text-base sm:text-lg text-[--color-muted] max-w-[58ch]">
          Systems exploration, natural language tooling, and algorithmic foundations. Select an entry to review implementation decisions and code.
        </p>
      </div>

      <div className="grid lg:grid-cols-12 gap-8 items-start">
        {/* Ledger Column (Left 5 cols) */}
        <div className="lg:col-span-5 space-y-2">
          <h3 className="sr-only">Project Index</h3>
          {projects.map((project, idx) => {
            const isSelected = selectedProject.name === project.name;
            const motionClass = idx < 4 ? `motion-step-${idx + 5}` : "";
            return (
              <button
                key={project.name}
                type="button"
                onClick={() => setSelectedProject(project)}
                className={`w-full text-left p-4 rounded transition-colors duration-150 cursor-pointer block ${motionClass} ${
                  isSelected
                    ? "bg-[--color-field] text-[--color-ink]"
                    : "bg-[--color-field-hover] text-[--color-muted] hover:text-[--color-ink] hover:bg-[--color-field-elevated]"
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="font-medium text-base text-[--color-ink]">
                    {project.name}
                  </span>
                  <span className="text-sm text-[--color-muted] font-['Source_Serif_4',serif] tabular-nums">
                    {project.year}
                  </span>
                </div>

                <div className="text-sm text-[--color-muted] mt-1 line-clamp-1">
                  {project.tagline}
                </div>

                <div className="flex flex-wrap gap-2 mt-3">
                  {project.tech.slice(0, 3).map((item) => (
                    <span
                      key={item}
                      className="px-2.5 py-1 rounded text-sm bg-[--color-field] text-[--color-ink]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </button>
            );
          })}
        </div>

        {/* Detailed Inspection Panel (Right 7 cols) */}
        <div
          data-ui="project-inspector"
          className="lg:col-span-7 p-6 sm:p-8 rounded-xl bg-[--color-field-elevated] space-y-6"
        >
          <div className="space-y-1">
            <h3 className="font-['Young_Serif',serif] text-2xl sm:text-3xl text-[--color-ink]">
              {selectedProject.name}
            </h3>
            <div className="text-sm text-[--color-accent] font-medium">
              {selectedProject.category} · {selectedProject.year}
            </div>

            <p className="text-base text-[--color-ink] font-medium pt-1">
              {selectedProject.tagline}
            </p>
          </div>

          <p className="text-base text-[--color-ink] leading-relaxed max-w-[58ch]">
            {selectedProject.description}
          </p>

          <div className="space-y-2 pt-2">
            <div className="text-sm text-[--color-muted]">
              Engineering Decisions
            </div>
            <ul className="space-y-2 text-sm text-[--color-ink] list-disc list-inside">
              {selectedProject.highlights.map((highlight) => (
                <li key={highlight} className="leading-relaxed">
                  {highlight}
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-2 pt-2">
            <div className="text-sm text-[--color-muted]">
              Technologies Used
            </div>
            <div className="flex flex-wrap gap-2">
              {selectedProject.tech.map((t) => (
                <span
                  key={t}
                  className="px-3 py-1.5 rounded bg-[--color-field] text-sm text-[--color-ink]"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div className="pt-4 flex flex-wrap items-center gap-4">
            <a
              href={selectedProject.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary px-5 py-2.5 rounded text-sm font-semibold transition-colors duration-150 inline-flex items-center min-h-[40px]"
            >
              Open GitHub Repository
            </a>
            <span className="text-sm text-[--color-muted]">
              Public repository under MIT license
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
