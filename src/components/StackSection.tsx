import { skillGroups } from "@/data/skills";

export function StackSection() {
  return (
    <section id="stack" className="border-b-2 border-[var(--ink)] bg-[var(--paper)]">
      {/* Section Header Bar */}
      <div className="border-b border-[var(--ink)] bg-[var(--paper-alt)] px-4 sm:px-6 lg:px-10 py-2.5 flex flex-wrap items-center justify-between gap-3 font-mono-tech text-[11px] uppercase tracking-[0.08em]">
        <div className="flex items-center gap-2 text-[var(--ink)]">
          <span className="inline-block w-2 h-2 bg-[var(--accent)]" aria-hidden="true" />
          <span>[ 03 // STACK_MATRIX ]</span>
        </div>
        <div className="text-[var(--ink-muted)]">
          EVALUATED VIA IMPLEMENTATION — ZERO ARBITRARY PERCENTAGE BARS
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-12 lg:py-16 space-y-8">
        <div className="space-y-3">
          <h2 className="font-display text-3xl sm:text-5xl text-[var(--ink)] uppercase">
            TECHNICAL FOUNDATIONS &amp; INQUIRIES
          </h2>
          <p className="text-base text-[var(--ink-muted)] max-w-[60ch]">
            Core languages, full-stack systems, storage layers, and active areas of research evaluated through shipped builds and algorithmic practice.
          </p>
        </div>

        {/* 2x2 Razor-Sharp 1px Blueprint Matrix */}
        <div className="grid md:grid-cols-2 border border-[var(--ink)] bg-[var(--ink)] gap-[1px]">
          {skillGroups.map((group, groupIdx) => {
            const isActiveInquiries = group.category === "Active Inquiries";
            const groupCode = `GRP-${String(groupIdx + 1).padStart(2, "0")}`;

            return (
              <div
                key={group.category}
                className="bg-[var(--paper)] flex flex-col justify-between"
              >
                <div>
                  {/* Matrix Cell Header */}
                  <div className="px-5 py-3.5 border-b border-[var(--ink)] bg-[var(--paper-alt)] flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono-tech text-xs font-bold text-[var(--accent)]">
                        {groupCode}
                      </span>
                      <h3 className="font-display text-lg sm:text-xl text-[var(--ink)] uppercase">
                        {group.category}
                      </h3>
                    </div>

                    {isActiveInquiries ? (
                      <span className="font-mono-tech text-[10px] uppercase tracking-[0.08em] px-2 py-0.5 bg-[var(--accent)] text-[var(--accent-ink)] font-semibold">
                        R&amp;D // ACTIVE
                      </span>
                    ) : (
                      <span className="font-mono-tech text-[10px] uppercase tracking-[0.08em] text-[var(--ink-muted)] tabular-nums">
                        {String(group.items.length).padStart(2, "0")} MODULES
                      </span>
                    )}
                  </div>

                  <p className="px-5 py-3 border-b border-[var(--ink)] text-sm text-[var(--ink-muted)]">
                    {group.summary}
                  </p>
                </div>

                {/* Items List */}
                <dl className="divide-y divide-[var(--ink)]/20 flex-1">
                  {group.items.map((item, itemIdx) => (
                    <div
                      key={item.name}
                      className="px-5 py-3.5 hover:bg-[var(--paper-alt)] transition-colors flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-4"
                    >
                      <dt className="font-mono-tech text-xs sm:text-sm font-semibold text-[var(--ink)] shrink-0 flex items-center gap-2">
                        <span className="text-[10px] text-[var(--ink-faint)] tabular-nums">
                          {String(itemIdx + 1).padStart(2, "0")}
                        </span>
                        <span>{item.name}</span>
                      </dt>
                      <dd className="text-sm text-[var(--ink-muted)] sm:text-right leading-snug">
                        {item.focus}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
