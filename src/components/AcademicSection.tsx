import Image from "next/image";
import { personal } from "@/data/personal";

const COURSEWORK = [
  {
    code: "CS-01",
    title: "Data Structures & Algorithms",
    focus: "Asymptotic complexity bounds, dynamic programming, disjoint sets, and graph traversal.",
  },
  {
    code: "CS-02",
    title: "Object-Oriented Programming",
    focus: "SOLID architectural principles, encapsulation hierarchies, and design patterns in Java & C++.",
  },
  {
    code: "CS-03",
    title: "Database Management Systems",
    focus: "Relational schema normalization, B-tree indexing strategies, and transactional concurrency.",
  },
  {
    code: "CS-04",
    title: "Operating Systems & Architecture",
    focus: "Process synchronization, virtual memory paging, caching, and kernel abstraction layers.",
  },
];

export function AcademicSection() {
  return (
    <section id="academics" className="border-b-2 border-[var(--ink)] bg-[var(--paper)]">
      {/* Section Header Bar */}
      <div className="border-b border-[var(--ink)] bg-[var(--paper-alt)] px-4 sm:px-6 lg:px-10 py-2.5 flex flex-wrap items-center justify-between gap-3 font-mono-tech text-[11px] uppercase tracking-[0.08em]">
        <div className="flex items-center gap-2 text-[var(--ink)]">
          <span className="inline-block w-2 h-2 bg-[var(--accent)]" aria-hidden="true" />
          <span>{"[ 04 // ACADEMIC_RECORD ]"}</span>
        </div>
        <div className="text-[var(--ink-muted)]">
          INSTITUTION: {personal.college.toUpperCase()} {"//"} B.TECH CSE
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-12 lg:py-16 space-y-8">
        <div className="space-y-3">
          <h2 className="font-display text-3xl sm:text-5xl text-[var(--ink)] uppercase">
            ACADEMIC STANDING &amp; SYLLABUS
          </h2>
          <p className="text-base text-[var(--ink-muted)] max-w-[60ch]">
            Sustained analytical performance in foundational computer science coursework, mathematical rigor, and software systems at {personal.college}.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 border border-[var(--ink)] bg-[var(--ink)] gap-[1px]">
          {/* Left 5 Cols: GPA Telemetry + Library Plate */}
          <div className="lg:col-span-5 bg-[var(--paper)] flex flex-col justify-between">
            <div className="p-6 border-b border-[var(--ink)] space-y-4">
              <div className="flex items-baseline justify-between gap-2">
                <span className="font-mono-tech text-[11px] uppercase tracking-[0.08em] text-[var(--accent)] font-semibold">
                  CUMULATIVE GPA
                </span>
                <span className="font-mono-tech text-[11px] uppercase tracking-[0.08em] text-[var(--ink-muted)]">
                  TOP COHORT STANDING
                </span>
              </div>
              <div className="font-display text-5xl sm:text-6xl text-[var(--ink)] tabular-nums">
                {personal.cgpa}
                <span className="text-2xl text-[var(--ink-muted)] font-mono-tech ml-2">/ 10.0</span>
              </div>

              <dl className="grid grid-cols-2 border border-[var(--ink)] bg-[var(--ink)] gap-[1px] pt-0">
                <div className="bg-[var(--paper-alt)] p-3.5">
                  <dt className="font-mono-tech text-[10px] uppercase tracking-[0.08em] text-[var(--ink-muted)]">
                    SEMESTER 01
                  </dt>
                  <dd className="font-mono-tech text-lg font-bold text-[var(--accent)] mt-1 tabular-nums">
                    {personal.sem1} <span className="text-[10px] font-normal">(PERFECT)</span>
                  </dd>
                </div>
                <div className="bg-[var(--paper-alt)] p-3.5">
                  <dt className="font-mono-tech text-[10px] uppercase tracking-[0.08em] text-[var(--ink-muted)]">
                    SEMESTER 02
                  </dt>
                  <dd className="font-mono-tech text-lg font-bold text-[var(--ink)] mt-1 tabular-nums">
                    {personal.sem2}
                  </dd>
                </div>
              </dl>
            </div>

            <figure className="group flex-1 flex flex-col">
              <div className="px-4 py-2 border-b border-[var(--ink)] bg-[var(--paper-alt)] font-mono-tech text-[11px] uppercase tracking-[0.08em] flex items-center justify-between">
                <span>FIG.03 // RESEARCH SPACE</span>
                <span className="text-[var(--ink-muted)]">STUDY_ARCHIVE</span>
              </div>
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[var(--paper-alt)]">
                <Image
                  src="/assets/architecture-and-design-library-vuw-pa01.jpg"
                  alt="Architecture and design academic library space"
                  fill
                  className="object-cover plate-photo"
                  sizes="(max-width: 1024px) 100vw, 480px"
                />
                <div className="absolute inset-0 halftone-overlay" aria-hidden="true" />
              </div>
              <figcaption className="px-4 py-2.5 font-mono-tech text-[11px] text-[var(--ink-muted)] border-t border-[var(--ink)] bg-[var(--paper)]">
                INDEPENDENT STUDY &amp; FORMAL TRANSCRIPTS AVAILABLE UPON REQUEST.
              </figcaption>
            </figure>
          </div>

          {/* Right 7 Cols: Semantic Coursework Table */}
          <div className="lg:col-span-7 bg-[var(--paper)] flex flex-col justify-between">
            <div className="p-6 sm:p-8 space-y-6">
              <div className="space-y-2">
                <div className="font-mono-tech text-xs uppercase tracking-[0.08em] text-[var(--accent)]">
                  [ CORE SYLLABUS // ANALYTICAL FOCUS ]
                </div>
                <h3 className="font-display text-2xl sm:text-3xl text-[var(--ink)] uppercase">
                  COURSEWORK SPECIFICATION
                </h3>
                <p className="text-sm sm:text-base text-[var(--ink-muted)] max-w-[58ch]">
                  Emphasis on discrete mathematics, asymptotic algorithm analysis, operating systems internals, and relational database architecture.
                </p>
              </div>

              <div className="overflow-x-auto border border-[var(--ink)]">
                <table className="w-full text-left border-collapse">
                  <caption className="visually-hidden">
                    Core computer science coursework and analytical focus areas at SRM University
                  </caption>
                  <thead>
                    <tr className="border-b border-[var(--ink)] bg-[var(--paper-alt)] font-mono-tech text-[11px] uppercase tracking-[0.08em] text-[var(--ink)]">
                      <th scope="col" className="py-3 px-4 border-r border-[var(--ink)] w-24">
                        CODE
                      </th>
                      <th scope="col" className="py-3 px-4 border-r border-[var(--ink)]">
                        SUBJECT
                      </th>
                      <th scope="col" className="py-3 px-4">
                        ANALYTICAL FOCUS
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--ink)]">
                    {COURSEWORK.map((course) => (
                      <tr key={course.code} className="hover:bg-[var(--paper-alt)] transition-colors align-top">
                        <th
                          scope="row"
                          className="py-4 px-4 border-r border-[var(--ink)] font-mono-tech text-xs font-bold text-[var(--accent)] whitespace-nowrap"
                        >
                          {course.code}
                        </th>
                        <td className="py-4 px-4 border-r border-[var(--ink)] font-semibold text-sm text-[var(--ink)]">
                          {course.title}
                        </td>
                        <td className="py-4 px-4 text-sm text-[var(--ink-muted)] leading-relaxed">
                          {course.focus}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="border-t border-[var(--ink)] px-6 sm:px-8 py-4 bg-[var(--paper-alt)] font-mono-tech text-[11px] uppercase tracking-[0.08em] text-[var(--ink-muted)] flex flex-wrap items-center justify-between gap-2">
              <span>VERIFICATION: OFFICIAL INSTITUTIONAL TRANSCRIPTS</span>
              <span className="text-[var(--ink)]">SRM_CSE // ON RECORD</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
