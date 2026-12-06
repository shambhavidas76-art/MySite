"use client";

import Image from "next/image";
import { personal } from "@/data/personal";

interface HeroAboutProps {
  onOpenResume: () => void;
}

const TIMELINE = [
  {
    year: "2022",
    phase: "FOUNDATIONS",
    detail: "Algorithmic logic, discrete problem-solving, and first systems experiments.",
  },
  {
    year: "2023",
    phase: "SRM UNIVERSITY",
    detail: "B.Tech CSE. Achieved 10.0 SGPA in Semester 1; focused on C++ and data structures.",
  },
  {
    year: "2024–NOW",
    phase: "NLP & PROTOCOLS",
    detail: "Built Tone Sentiment Analyzer, explored NitroStack MCP internals, and C++20 DSA.",
  },
  {
    year: "NEXT",
    phase: "INTERNSHIPS & R&D",
    detail: "Seeking software engineering and systems research roles prioritizing correctness.",
  },
];

export function HeroAbout({ onOpenResume }: HeroAboutProps) {
  return (
    <section id="about" className="border-b-2 border-[var(--ink)] bg-[var(--paper)]">
      {/* Top Blueprint Telemetry Bar */}
      <div className="border-b border-[var(--ink)] bg-[var(--paper-alt)] px-4 sm:px-6 lg:px-10 py-2.5 flex flex-wrap items-center justify-between gap-3 font-mono-tech text-[11px] uppercase tracking-[0.08em]">
        <div className="flex items-center gap-2 text-[var(--ink)]">
          <span className="inline-block w-2 h-2 bg-[var(--accent)]" aria-hidden="true" />
          <span>[ 01 // ENGINEER_DOSSIER ]</span>
        </div>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-1 text-[var(--ink-muted)]">
          <span>UNIT: {personal.name.toUpperCase()}</span>
          <span>INST: {personal.college.toUpperCase()}</span>
          <span className="text-[var(--ink)] font-semibold">CGPA: {personal.cgpa} / 10.0</span>
          <span className="text-[var(--accent)] font-semibold">STATUS: AVAILABLE</span>
        </div>
      </div>

      {/* Main Split Blueprint Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-10 lg:py-14">
        <div className="grid lg:grid-cols-12 border border-[var(--ink)] bg-[var(--ink)] gap-[1px]">
          {/* Left 7 Cols: Macro Typography + Intro + CTAs */}
          <div className="lg:col-span-7 bg-[var(--paper)] p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-8 relative blueprint-grid-bg">
            {/* Corner Registration Crosshairs */}
            <span className="font-mono-tech text-xs text-[var(--ink-faint)] absolute top-2 left-2.5 select-none" aria-hidden="true">
              +
            </span>
            <span className="font-mono-tech text-xs text-[var(--ink-faint)] absolute top-2 right-2.5 select-none" aria-hidden="true">
              +
            </span>

            <div className="space-y-6 pt-2">
              <div className="font-mono-tech text-xs uppercase tracking-[0.1em] text-[var(--accent)]">
                {"/// UNDERGRADUATE ENGINEER — Full Stack Developer — SYSTEMS, NLP & TOOLING"}
              </div>

<h1
                id="hero-heading"
                tabIndex={-1}
                className="font-display text-[var(--ink)] text-[clamp(2.75rem,7.2vw,5.75rem)] leading-[0.88] tracking-[-0.04em] uppercase"
              >
                He! It's me <span className="text-[var(--accent)] font-semibold">{personal.name}</span>
              </h1>

              <p className="text-base sm:text-lg text-[var(--ink-muted)] leading-relaxed max-w-[56ch]">
                I&apos;m <strong className="text-[var(--ink)] font-semibold">{personal.name}</strong>, an undergraduate engineering student at{" "}
                <strong className="text-[var(--ink)] font-semibold">{personal.college}</strong> ({personal.cgpa} CGPA, 10.0 in Sem 1). Building things, breaking things, learning why they broke — at the intersection of modern C++, TypeScript, Python, Java, JavaScript, Node, React, and developer protocols.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="#work"
                  className="font-mono-tech text-xs uppercase tracking-[0.08em] px-5 py-3.5 bg-[var(--accent)] text-[var(--accent-ink)] hover:bg-[var(--ink)] transition-colors inline-flex items-center gap-2 min-h-[44px]"
                >
                  <span>EXPLORE WORK_LEDGER</span>
                  <span aria-hidden="true">→</span>
                </a>

                <button
                  type="button"
                  onClick={onOpenResume}
                  className="font-mono-tech text-xs uppercase tracking-[0.08em] px-5 py-3.5 border border-[var(--ink)] bg-[var(--paper)] text-[var(--ink)] hover:bg-[var(--ink)] hover:text-[var(--paper)] transition-colors inline-flex items-center gap-2 min-h-[44px] cursor-pointer"
                >
                  <span>INSPECT CV / PDF</span>
                </button>

                <a
                  href={personal.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono-tech text-xs uppercase tracking-[0.08em] px-4 py-3.5 border border-[var(--ink)] bg-[var(--paper-alt)] text-[var(--ink)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors inline-flex items-center min-h-[44px]"
                >
                  GITHUB ↗
                </a>
              </div>
            </div>
          </div>

          {/* Right 5 Cols: Technical Plate + 4-Cell Telemetry Readout */}
          <div className="lg:col-span-5 bg-[var(--paper)] flex flex-col justify-between">
            <figure className="group border-b border-[var(--ink)] flex-1 flex flex-col">
              <div className="flex items-center justify-between px-4 py-2 border-b border-[var(--ink)] bg-[var(--paper-alt)] font-mono-tech text-[11px] uppercase tracking-[0.08em]">
                <span>FIG.01 // STRUCTURAL PLATE</span>
                <span className="text-[var(--accent)]">ARCHIVE_REF_CHANDIGARH</span>
              </div>

              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[var(--paper-alt)]">
                <Image
                  src="/assets/chandigarh-secretariat.jpg"
                  alt="Concrete brutalist facade of the Chandigarh Secretariat in India"
                  fill
                  priority
                  className="object-cover plate-photo"
                  sizes="(max-width: 1024px) 100vw, 480px"
                />
                <div className="absolute inset-0 halftone-overlay" aria-hidden="true" />
              </div>

              <figcaption className="px-4 py-2.5 font-mono-tech text-[11px] text-[var(--ink-muted)] border-t border-[var(--ink)] bg-[var(--paper)]">
                CHANDIGARH SECRETARIAT — ENDURING ARCHITECTURAL FOUNDATIONS.
              </figcaption>
            </figure>

            {/* 4-Cell Metric Strip */}
            <dl className="grid grid-cols-2 bg-[var(--ink)] gap-[1px]">
              <div className="bg-[var(--paper)] p-4">
                <dt className="font-mono-tech text-[10px] uppercase tracking-[0.08em] text-[var(--ink-muted)]">
                  OVERALL CGPA
                </dt>
                <dd className="font-display text-2xl sm:text-3xl text-[var(--ink)] mt-1 tabular-nums">
                  {personal.cgpa}
                </dd>
              </div>
              <div className="bg-[var(--paper)] p-4">
                <dt className="font-mono-tech text-[10px] uppercase tracking-[0.08em] text-[var(--ink-muted)]">
                  SEM 1 SGPA
                </dt>
                <dd className="font-display text-2xl sm:text-3xl text-[var(--accent)] mt-1 tabular-nums">
                  {personal.sem1}
                </dd>
              </div>
              <div className="bg-[var(--paper)] p-4">
                <dt className="font-mono-tech text-[10px] uppercase tracking-[0.08em] text-[var(--ink-muted)]">
                  SEM 2 SGPA
                </dt>
                <dd className="font-display text-2xl sm:text-3xl text-[var(--ink)] mt-1 tabular-nums">
                  {personal.sem2}
                </dd>
              </div>
              <div className="bg-[var(--paper)] p-4">
                <dt className="font-mono-tech text-[10px] uppercase tracking-[0.08em] text-[var(--ink-muted)]">
                  PRIMARY STACK
                </dt>
                <dd className="font-display text-xl sm:text-2xl text-[var(--ink)] mt-1">
                  C/C++, Python, Java, JavaScript, Node, React
                </dd>
              </div>
            </dl>
          </div>
        </div>

        {/* Lower Engineering Perspective & Chronology Block */}
        <div className="mt-8 grid lg:grid-cols-12 border border-[var(--ink)] bg-[var(--ink)] gap-[1px]">
          <div className="lg:col-span-5 bg-[var(--paper-alt)] flex flex-col justify-between">
            <div className="px-4 py-2 border-b border-[var(--ink)] font-mono-tech text-[11px] uppercase tracking-[0.08em] flex items-center justify-between">
              <span>FIG.02 // ENGINEERING PERSPECTIVE</span>
              <span className="text-[var(--ink-muted)]">REV_LOG</span>
            </div>

            <div className="group relative aspect-[16/10] w-full overflow-hidden border-b border-[var(--ink)]">
              <Image
                src="/assets/concrete-architecture-doylestown-pa-mercer-museum-5.jpg"
                alt="Reinforced concrete arches inside Mercer Museum"
                fill
                className="object-cover plate-photo"
                sizes="(max-width: 1024px) 100vw, 440px"
              />
              <div className="absolute inset-0 halftone-overlay" aria-hidden="true" />
            </div>

            <ol className="divide-y divide-[var(--ink)] bg-[var(--paper)]">
              {TIMELINE.map((entry) => (
                <li key={entry.year} className="p-3.5 grid grid-cols-12 gap-3 items-baseline">
                  <span className="col-span-4 font-mono-tech text-xs font-bold text-[var(--accent)] tabular-nums">
                    {entry.year}
                  </span>
                  <div className="col-span-8">
                    <div className="font-mono-tech text-[11px] uppercase tracking-[0.08em] font-semibold text-[var(--ink)]">
                      {entry.phase}
                    </div>
                    <p className="text-xs text-[var(--ink-muted)] mt-0.5 leading-relaxed">
                      {entry.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="lg:col-span-7 bg-[var(--paper)] p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="font-mono-tech text-xs uppercase tracking-[0.1em] text-[var(--ink-muted)]">
                [ FIELD_NOTES // ON INVARIANTS &amp; FAILURE MODES ]
              </div>
              <h2 className="font-display text-2xl sm:text-3xl text-[var(--ink)] uppercase">
                BUILT ON CONSTRAINTS.
              </h2>

              <div className="space-y-4 text-base text-[var(--ink)] leading-relaxed max-w-[60ch]">
                <p>
                  I got into engineering because software gives you zero room to bluff: either your invariants hold under load, or your system fails. Every reliable piece of software starts with an honest model of what can break.
                </p>
                <p>
                  Outside university coursework, my work spans two ends of the stack. On one end, I solve graph and dynamic programming problems in modern C++, focusing on asymptotic bounds and memory efficiency. On the other end, I investigate developer tooling protocols like{" "}
                  <code className="font-mono-tech text-xs px-1.5 py-0.5 border border-[var(--ink)] bg-[var(--paper-alt)] text-[var(--ink)]">
                    Model Context Protocol (MCP)
                  </code>{" "}
                  and TypeScript frameworks to understand how agents and tool schemas dispatch at runtime.
                </p>
                <p>
                  When building systems—from tokenizer heuristics in my Tone Sentiment Analyzer to structured relational schemas—I stress-test edge cases first and optimize for clarity over cleverness.
                </p>
              </div>
            </div>

            <div className="border-t border-[var(--ink)] pt-4 flex flex-wrap items-center justify-between gap-3 font-mono-tech text-xs uppercase tracking-[0.06em] text-[var(--ink-muted)]">
              <span>BASE // {personal.location.toUpperCase()}</span>
              <span>TARGET // SWE INTERNSHIPS &amp; SYSTEMS RESEARCH</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
