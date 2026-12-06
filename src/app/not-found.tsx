import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-[100dvh] flex items-center justify-center p-6 bg-[var(--paper)] text-[var(--ink)] blueprint-grid-bg">
      <div className="max-w-lg w-full border-2 border-[var(--ink)] bg-[var(--paper)] p-8 space-y-6">
        <div className="font-mono-tech text-xs uppercase tracking-[0.1em] text-[var(--accent)]">
          [ ERR_404 // ROUTE_NOT_FOUND ]
        </div>
        <h1 className="font-display text-5xl sm:text-6xl uppercase text-[var(--ink)]">
          404
        </h1>
        <p className="text-base text-[var(--ink-muted)]">
          The requested dossier path does not exist in this portfolio build.
        </p>
        <Link
          href="/"
          className="inline-flex items-center font-mono-tech text-xs uppercase tracking-[0.08em] px-5 py-3 bg-[var(--ink)] text-[var(--paper)] hover:bg-[var(--accent)] transition-colors"
        >
          ← RETURN TO PORTFOLIO
        </Link>
      </div>
    </main>
  );
}
