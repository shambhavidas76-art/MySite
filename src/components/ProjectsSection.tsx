"use client";

import { useRef, useState } from "react";
import { projects, Project } from "@/data/projects";

type CategoryFilter = "ALL" | Project["category"];

const CATEGORIES: { id: CategoryFilter; code: string; label: string }[] = [
  { id: "ALL", code: "00", label: "All Systems" },
  { id: "AI & Systems", code: "01", label: "AI & Systems" },
  { id: "Tooling & Architecture", code: "02", label: "Tooling & Architecture" },
  { id: "Foundations & DSA", code: "03", label: "Foundations & DSA" },
];

export function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>("ALL");
  const [selectedId, setSelectedId] = useState<string>(projects[0].id);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const filteredProjects =
    activeCategory === "ALL"
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  const selectedProject =
    filteredProjects.find((p) => p.id === selectedId) ?? filteredProjects[0];

  const handleSelectCategory = (category: CategoryFilter) => {
    setActiveCategory(category);
    const nextList =
      category === "ALL"
        ? projects
        : projects.filter((project) => project.category === category);
    if (nextList.length > 0 && !nextList.some((p) => p.id === selectedId)) {
      setSelectedId(nextList[0].id);
    }
  };

  const handleTabKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex = index;
    if (e.key === "ArrowRight") {
      nextIndex = (index + 1) % CATEGORIES.length;
    } else if (e.key === "ArrowLeft") {
      nextIndex = (index - 1 + CATEGORIES.length) % CATEGORIES.length;
    } else if (e.key === "Home") {
      nextIndex = 0;
    } else if (e.key === "End") {
      nextIndex = CATEGORIES.length - 1;
    } else {
      return;
    }

    e.preventDefault();
    const targetCategory = CATEGORIES[nextIndex];
    handleSelectCategory(targetCategory.id);
    tabRefs.current[nextIndex]?.focus();
  };

  const activeTabDomId = `project-tab-${CATEGORIES.findIndex((c) => c.id === activeCategory)}`;

  return (
    <section id="work" className="border-b-2 border-[var(--ink)] bg-[var(--paper)]">
      {/* Section Header Bar */}
      <div className="border-b border-[var(--ink)] bg-[var(--paper-alt)] px-4 sm:px-6 lg:px-10 py-2.5 flex flex-wrap items-center justify-between gap-3 font-mono-tech text-[11px] uppercase tracking-[0.08em]">
        <div className="flex items-center gap-2 text-[var(--ink)]">
          <span className="inline-block w-2 h-2 bg-[var(--accent)]" aria-hidden="true" />
          <span>[ 02 // WORK_LEDGER ]</span>
        </div>
        <div className="text-[var(--ink-muted)] tabular-nums">
          INDEXED ENTRIES: {String(filteredProjects.length).padStart(2, "0")} /{" "}
          {String(projects.length).padStart(2, "0")}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-12 lg:py-16 space-y-8">
        {/* Heading & Filter Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3">
            <h2 className="font-display text-3xl sm:text-5xl text-[var(--ink)] uppercase">
              SELECTED ENGINEERING WORK
            </h2>
            <p className="text-base text-[var(--ink-muted)] max-w-[58ch]">
              Systems exploration, natural language tooling, and algorithmic foundations. Filter by discipline or select a ledger row to inspect architectural decisions.
            </p>
          </div>

          {/* Accessible Horizontal Scrollable Tablist (Modern Web Guidance) */}
          <div
            role="tablist"
            aria-label="Filter projects by discipline"
            className="flex overflow-x-auto border border-[var(--ink)] bg-[var(--ink)] gap-[1px] shrink-0 max-w-full"
          >
            {CATEGORIES.map((category, idx) => {
              const count =
                category.id === "ALL"
                  ? projects.length
                  : projects.filter((p) => p.category === category.id).length;
              const isSelected = activeCategory === category.id;

              return (
                <button
                  key={category.id}
                  ref={(el) => {
                    tabRefs.current[idx] = el;
                  }}
                  id={`project-tab-${idx}`}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => handleSelectCategory(category.id)}
                  onKeyDown={(e) => handleTabKeyDown(e, idx)}
                  className={`relative flex-none font-mono-tech text-xs uppercase tracking-[0.06em] px-4 py-3 transition-colors cursor-pointer whitespace-nowrap min-h-[44px] flex items-center gap-2 ${
                    isSelected
                      ? "bg-[var(--ink)] text-[var(--paper)]"
                      : "bg-[var(--paper)] text-[var(--ink)] hover:bg-[var(--paper-alt)]"
                  }`}
                >
                  <span
                    className={isSelected ? "text-[var(--accent)] font-bold" : "text-[var(--ink-muted)]"}
                  >
                    [{category.code}]
                  </span>
                  <span>{category.label}</span>
                  <span className="tabular-nums opacity-75">({count})</span>
                  {isSelected && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-[3px] bg-[var(--accent)]"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Tabpanel: Master-Detail Blueprint Ledger */}
        <div
          role="tabpanel"
          aria-labelledby={activeTabDomId}
          tabIndex={0}
          className="grid lg:grid-cols-12 border border-[var(--ink)] bg-[var(--ink)] gap-[1px]"
        >
          {/* Left 5 Cols: Project Ledger Rows */}
          <div className="lg:col-span-5 bg-[var(--paper-alt)] flex flex-col divide-y divide-[var(--ink)]">
            <div className="px-4 py-2.5 bg-[var(--paper-alt)] font-mono-tech text-[11px] uppercase tracking-[0.08em] text-[var(--ink-muted)] flex items-center justify-between">
              <span>PROJECT_INDEX</span>
              <span>YEAR / TAGS</span>
            </div>

            {filteredProjects.map((project, idx) => {
              const isSelected = selectedProject.id === project.id;
              const code = `PRJ-${String(idx + 1).padStart(2, "0")}`;

              return (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => setSelectedId(project.id)}
                  aria-pressed={isSelected}
                  className={`w-full text-left p-4 sm:p-5 transition-colors cursor-pointer block border-l-4 ${
                    isSelected
                      ? "bg-[var(--ink)] text-[var(--paper)] border-l-[var(--accent)]"
                      : "bg-[var(--paper)] text-[var(--ink)] border-l-transparent hover:bg-[var(--paper-alt)]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 font-mono-tech text-[11px] uppercase tracking-[0.08em]">
                    <span className={isSelected ? "text-[var(--accent)] font-bold" : "text-[var(--ink-muted)]"}>
                      {code} {"//"} {project.category}
                    </span>
                    <span className={`tabular-nums ${isSelected ? "text-[var(--paper-alt)]" : "text-[var(--ink-muted)]"}`}>
                      {project.year}
                    </span>
                  </div>

                  <div className="font-display text-lg sm:text-xl mt-1.5 uppercase tracking-tight">
                    {project.name}
                  </div>

                  <p
                    className={`text-sm mt-1 line-clamp-1 ${
                      isSelected ? "text-[var(--paper-alt)]/85" : "text-[var(--ink-muted)]"
                    }`}
                  >
                    {project.tagline}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {project.tech.slice(0, 3).map((item) => (
                      <span
                        key={item}
                        className={`font-mono-tech text-[10px] uppercase tracking-[0.06em] px-2 py-0.5 border ${
                          isSelected
                            ? "border-[var(--paper)]/30 text-[var(--paper)]"
                            : "border-[var(--ink)]/30 text-[var(--ink-muted)]"
                        }`}
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right 7 Cols: Detailed Spec Sheet Inspector */}
          <article className="lg:col-span-7 bg-[var(--paper)] p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-8 relative">
            <span
              className="font-mono-tech text-xs text-[var(--ink-faint)] absolute top-2 right-3 select-none"
              aria-hidden="true"
            >
              +
            </span>

            <div className="space-y-6">
              {/* Top Spec Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--ink)] pb-4">
                <div className="font-mono-tech text-xs uppercase tracking-[0.08em] text-[var(--accent)] font-semibold">
                  {"SPEC_SHEET //"} {selectedProject.category}
                </div>
                <div className="flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.08em]">
                  {selectedProject.featured && (
                    <span className="px-2 py-0.5 bg-[var(--accent)] text-[var(--accent-ink)] font-semibold">
                      FEATURED
                    </span>
                  )}
                  <span className="px-2 py-0.5 border border-[var(--ink)] text-[var(--ink)] tabular-nums">
                    {selectedProject.year}
                  </span>
                </div>
              </div>

              {/* Title & Summary */}
              <div className="space-y-2">
                <h3 className="font-display text-2xl sm:text-4xl text-[var(--ink)] uppercase">
                  {selectedProject.name}
                </h3>
                <p className="font-mono-tech text-xs uppercase tracking-[0.06em] text-[var(--ink-muted)]">
                  {selectedProject.tagline}
                </p>
              </div>

              <p className="text-base text-[var(--ink)] leading-relaxed max-w-[60ch]">
                {selectedProject.description}
              </p>

              {/* Engineering Decisions */}
              <div className="border border-[var(--ink)] bg-[var(--paper-alt)] p-5 space-y-3">
                <div className="font-mono-tech text-xs uppercase tracking-[0.08em] text-[var(--ink)] font-semibold">
                  [ ENGINEERING DECISIONS &amp; IMPLEMENTATION ]
                </div>
                <ol className="space-y-2.5 text-sm text-[var(--ink)]">
                  {selectedProject.highlights.map((highlight, index) => (
                    <li key={highlight} className="flex items-start gap-3 leading-relaxed">
                      <span className="font-mono-tech text-xs font-bold text-[var(--accent)] shrink-0 mt-0.5 tabular-nums">
                        {String(index + 1).padStart(2, "0")}.
                      </span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Tech Stack */}
              <div className="space-y-2">
                <div className="font-mono-tech text-[11px] uppercase tracking-[0.08em] text-[var(--ink-muted)]">
                  TECHNOLOGIES &amp; PROTOCOLS
                </div>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.tech.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono-tech text-xs uppercase tracking-[0.06em] px-3 py-1.5 border border-[var(--ink)] bg-[var(--paper)] text-[var(--ink)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer Action */}
            <div className="border-t border-[var(--ink)] pt-5 flex flex-wrap items-center justify-between gap-4">
              <a
                href={selectedProject.github}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono-tech text-xs uppercase tracking-[0.08em] px-5 py-3.5 bg-[var(--ink)] text-[var(--paper)] hover:bg-[var(--accent)] transition-colors inline-flex items-center gap-2 min-h-[44px]"
              >
                <span>OPEN GITHUB REPOSITORY</span>
                <span aria-hidden="true">↗</span>
              </a>
              <span className="font-mono-tech text-[11px] uppercase tracking-[0.06em] text-[var(--ink-muted)]">
                PUBLIC SOURCE // GIT_REMOTE
              </span>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
