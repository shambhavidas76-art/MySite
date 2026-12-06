"use client";

import { useState } from "react";
import { personal } from "@/data/personal";

interface NavbarProps {
  onOpenResume: () => void;
}

const NAV_ITEMS = [
  { id: "about", code: "01", label: "About" },
  { id: "work", code: "02", label: "Work" },
  { id: "stack", code: "03", label: "Stack" },
  { id: "academics", code: "04", label: "Academics" },
  { id: "contact", code: "05", label: "Contact" },
];

export function Navbar({ onOpenResume }: NavbarProps) {
  const [copied, setCopied] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personal.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${personal.email}`;
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-[var(--paper)] border-b-2 border-[var(--ink)]">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 h-16 flex items-center justify-between gap-4">
        {/* Unit Mark */}
        <a
          href="#top"
          className="flex items-center gap-3 group shrink-0"
        >
          <span className="inline-flex items-center justify-center w-8 h-8 bg-[var(--ink)] text-[var(--paper)] font-mono-tech text-xs font-bold group-hover:bg-[var(--accent)] transition-colors">
            SD
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-mono-tech text-xs font-bold tracking-[0.08em] uppercase text-[var(--ink)]">
              {personal.name}
            </span>
            <span className="font-mono-tech text-[10px] tracking-[0.08em] uppercase text-[var(--ink-muted)] mt-0.5">
              REV 2.6 // {personal.college}
            </span>
          </span>
        </a>

        {/* Primary Desktop Navigation */}
        <nav aria-label="Primary" className="hidden lg:flex items-center">
          <ul className="flex items-center border-l border-[var(--ink)]">
            {NAV_ITEMS.map((item) => (
              <li key={item.id} className="border-r border-[var(--ink)]">
                <a
                  href={`#${item.id}`}
                  className="font-mono-tech text-xs uppercase tracking-[0.08em] px-4 py-2.5 flex items-center gap-1.5 text-[var(--ink)] hover:bg-[var(--ink)] hover:text-[var(--paper)] transition-colors"
                >
                  <span className="text-[var(--accent)]">[{item.code}]</span>
                  <span>{item.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenResume}
            className="font-mono-tech text-xs uppercase tracking-[0.08em] px-3.5 py-2 border border-[var(--ink)] bg-[var(--paper)] text-[var(--ink)] hover:bg-[var(--ink)] hover:text-[var(--paper)] transition-colors cursor-pointer min-h-[40px]"
          >
            CV / PDF
          </button>

          <button
            type="button"
            onClick={handleCopyEmail}
            className="hidden sm:inline-flex items-center font-mono-tech text-xs uppercase tracking-[0.08em] px-3.5 py-2 bg-[var(--accent)] text-[var(--accent-ink)] hover:bg-[var(--ink)] transition-colors cursor-pointer min-h-[40px]"
          >
            {copied ? "COPIED ✓" : "COPY EMAIL"}
          </button>

          <button
            type="button"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden font-mono-tech text-xs uppercase tracking-[0.08em] px-3 py-2 border border-[var(--ink)] bg-[var(--paper-alt)] text-[var(--ink)] min-h-[40px] cursor-pointer"
          >
            {mobileOpen ? "CLOSE [X]" : "MENU [=]"}
          </button>
        </div>
      </div>

      {/* Screen-reader status announcement for email copy */}
      <div role="status" aria-live="polite" className="visually-hidden">
        {copied ? `Copied ${personal.email} to clipboard.` : ""}
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile"
          className="lg:hidden border-t border-[var(--ink)] bg-[var(--paper-alt)]"
        >
          <ul className="divide-y divide-[var(--ink)]">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={() => setMobileOpen(false)}
                  className="font-mono-tech text-xs uppercase tracking-[0.08em] px-5 py-3.5 flex items-center justify-between text-[var(--ink)] hover:bg-[var(--ink)] hover:text-[var(--paper)] transition-colors"
                >
                  <span>
                    <span className="text-[var(--accent)] mr-2">[{item.code}]</span>
                    {item.label}
                  </span>
                  <span aria-hidden="true">→</span>
                </a>
              </li>
            ))}
            <li className="p-4 flex gap-2">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  handleCopyEmail();
                }}
                className="w-full font-mono-tech text-xs uppercase tracking-[0.08em] px-4 py-3 bg-[var(--accent)] text-[var(--accent-ink)] cursor-pointer"
              >
                {copied ? "COPIED EMAIL ✓" : `COPY ${personal.email}`}
              </button>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
