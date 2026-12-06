import { personal } from "@/data/personal";

export function Footer() {
  return (
    <footer className="bg-[var(--paper-alt)] text-[var(--ink)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-10 space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[var(--ink)] pb-6">
          <div className="space-y-1">
            <div className="font-mono-tech text-xs uppercase tracking-[0.08em] font-bold text-[var(--ink)]">
              © 2026 {personal.name.toUpperCase()} {"//"} {personal.college.toUpperCase()}
            </div>
            <div className="font-mono-tech text-[11px] uppercase tracking-[0.06em] text-[var(--ink-muted)]">
              SWISS INDUSTRIAL BLUEPRINT PORTFOLIO — UNIT / SD-01
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4 font-mono-tech text-xs uppercase tracking-[0.08em]">
            <a
              href={personal.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--accent)] transition-colors underline underline-offset-4"
            >
              GITHUB ↗
            </a>
            <a
              href={personal.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--accent)] transition-colors underline underline-offset-4"
            >
              LINKEDIN ↗
            </a>
            <a
              href={`mailto:${personal.email}`}
              className="hover:text-[var(--accent)] transition-colors underline underline-offset-4"
            >
              EMAIL ↗
            </a>
            <a
              href="#top"
              className="px-3 py-1.5 border border-[var(--ink)] bg-[var(--paper)] hover:bg-[var(--ink)] hover:text-[var(--paper)] transition-colors"
            >
              TOP ↑
            </a>
          </div>
        </div>

        <details className="font-mono-tech text-[11px] text-[var(--ink-muted)]">
          <summary className="cursor-pointer uppercase tracking-[0.08em] hover:text-[var(--ink)] select-none">
            [ PLATE ATTRIBUTIONS // WIKIMEDIA COMMONS ]
          </summary>
          <ul className="mt-3 space-y-1.5 pl-4 border-l-2 border-[var(--accent)]">
            <li>
              FIG.01: &ldquo;Chandigarh Secretariat&rdquo; by Lian Chang (CC BY 2.0, Wikimedia Commons).
            </li>
            <li>
              FIG.02: &ldquo;Concrete Architecture - Doylestown, PA - Mercer Museum (5)&rdquo; by Bmzuckerman (CC BY 4.0, Wikimedia Commons).
            </li>
            <li>
              FIG.03: &ldquo;Architecture and Design Library VUW PA01&rdquo; by Paora (CC0, Wikimedia Commons).
            </li>
          </ul>
        </details>
      </div>
    </footer>
  );
}
