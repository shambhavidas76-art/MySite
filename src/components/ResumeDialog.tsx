"use client";

import { useEffect, useRef, useState } from "react";
import { personal } from "@/data/personal";
import { projects } from "@/data/projects";
import { skillGroups } from "@/data/skills";
import { generateResumePdf } from "@/lib/generateResumePdf";

interface ResumeDialogProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeDialog({ open, onClose }: ResumeDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [downloading, setDownloading] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  // Sync React state when native ESC / form / backdrop closes the dialog
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = "";
      onClose();
    };

    dialog.addEventListener("close", handleClose);
    return () => dialog.removeEventListener("close", handleClose);
  }, [onClose]);

  // Progressive fallback for browsers lacking <dialog closedby="any"> (e.g. Safari)
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || "closedBy" in HTMLDialogElement.prototype) return;

    let pressedOutside = false;
    const isOutside = (e: PointerEvent) => {
      const rect = dialog.getBoundingClientRect();
      return (
        e.clientX < rect.left ||
        e.clientX > rect.right ||
        e.clientY < rect.top ||
        e.clientY > rect.bottom
      );
    };

    const onPointerDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const onPointerUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) {
        dialog.close();
      }
      pressedOutside = false;
    };

    dialog.addEventListener("pointerdown", onPointerDown);
    dialog.addEventListener("pointerup", onPointerUp);
    return () => {
      dialog.removeEventListener("pointerdown", onPointerDown);
      dialog.removeEventListener("pointerup", onPointerUp);
    };
  }, []);

  const handleDownloadPdf = () => {
    setDownloading(true);
    try {
      generateResumePdf();
    } finally {
      setDownloading(false);
    }
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="resume-dialog-title"
      {...({ closedby: "any" } as Record<string, string>)}
      className="bg-[var(--paper)] text-[var(--ink)]"
    >
      <div className="flex flex-col max-h-[calc(100dvh-2rem)]">
        {/* Top Control Strip */}
        <div className="no-print flex flex-wrap items-center justify-between gap-3 border-b-2 border-[var(--ink)] bg-[var(--paper-alt)] px-5 py-3">
          <div className="font-mono-tech text-xs tracking-[0.08em] uppercase text-[var(--ink)] flex items-center gap-2">
            <span className="inline-block w-2 h-2 bg-[var(--accent)]" aria-hidden="true" />
            <span>[ CV_DOSSIER // {personal.resumeFilename} ]</span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleDownloadPdf}
              disabled={downloading}
              className="font-mono-tech text-xs uppercase tracking-[0.08em] px-4 py-2 bg-[var(--accent)] text-[var(--accent-ink)] hover:bg-[var(--ink)] transition-colors cursor-pointer disabled:opacity-60"
            >
              {downloading ? "GENERATING..." : "DOWNLOAD PDF ↓"}
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="font-mono-tech text-xs uppercase tracking-[0.08em] px-4 py-2 border border-[var(--ink)] bg-[var(--paper)] text-[var(--ink)] hover:bg-[var(--ink)] hover:text-[var(--paper)] transition-colors cursor-pointer"
            >
              PRINT
            </button>
            <form method="dialog">
              <button
                type="submit"
                autoFocus
                className="font-mono-tech text-xs uppercase tracking-[0.08em] px-4 py-2 border border-[var(--ink)] bg-[var(--ink)] text-[var(--paper)] hover:bg-[var(--accent)] hover:border-[var(--accent)] transition-colors cursor-pointer"
              >
                CLOSE [ESC]
              </button>
            </form>
          </div>
        </div>

        {/* Scrollable CV Sheet */}
        <div className="overflow-y-auto p-6 sm:p-10 space-y-8 bg-[var(--paper)]">
          {/* CV Header */}
          <div className="border-b-2 border-[var(--ink)] pb-5 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h1
                id="resume-dialog-title"
                className="font-display text-3xl sm:text-4xl text-[var(--ink)] tracking-tight"
              >
                {personal.name}
              </h1>
              <p className="font-mono-tech text-xs uppercase tracking-[0.08em] text-[var(--accent)] mt-2">
                UNDERGRADUATE ENGINEER {"//"} {personal.college} {"//"} {personal.location}
              </p>
            </div>
            <div className="font-mono-tech text-xs text-[var(--ink-muted)] space-y-1 sm:text-right">
              <div>{personal.email}</div>
              <div>+91 {personal.phone}</div>
              <div>github.com/shambhavidas76-art</div>
            </div>
          </div>

          {/* Education */}
          <section className="space-y-3">
            <h2 className="font-mono-tech text-xs uppercase tracking-[0.1em] text-[var(--accent)] border-b border-[var(--ink)] pb-1">
              01 // EDUCATION &amp; ACADEMIC STANDING
            </h2>
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
              <div>
                <div className="font-semibold text-base text-[var(--ink)]">
                  {personal.college} — Undergraduate Computer Science &amp; Engineering
                </div>
                <p className="text-sm text-[var(--ink-muted)] mt-1">
                  Core Coursework: Data Structures &amp; Algorithms, Object-Oriented Programming, Database Management Systems, Operating Systems &amp; Architecture.
                </p>
              </div>
              <div className="font-mono-tech text-xs uppercase tracking-[0.06em] shrink-0 border border-[var(--ink)] px-3 py-1.5 bg-[var(--paper-alt)]">
                CGPA: {personal.cgpa} / 10.0 · SEM 1: {personal.sem1} · SEM 2: {personal.sem2}
              </div>
            </div>
          </section>

          {/* Technical Skills */}
          <section className="space-y-3">
            <h2 className="font-mono-tech text-xs uppercase tracking-[0.1em] text-[var(--accent)] border-b border-[var(--ink)] pb-1">
              02 // TECHNICAL STACK &amp; ACTIVE INQUIRIES
            </h2>
            <dl className="grid sm:grid-cols-2 gap-3">
              {skillGroups.map((group) => (
                <div key={group.category} className="border border-[var(--ink)] p-3 bg-[var(--paper-alt)]">
                  <dt className="font-mono-tech text-xs uppercase tracking-[0.08em] font-semibold text-[var(--ink)]">
                    {group.category}
                  </dt>
                  <dd className="text-sm text-[var(--ink-muted)] mt-1">
                    {group.items.map((item) => item.name).join(" · ")}
                  </dd>
                </div>
              ))}
            </dl>
          </section>

          {/* Engineering Projects */}
          <section className="space-y-4">
            <h2 className="font-mono-tech text-xs uppercase tracking-[0.1em] text-[var(--accent)] border-b border-[var(--ink)] pb-1">
              03 // SELECTED ENGINEERING WORK
            </h2>
            <div className="space-y-4">
              {projects.map((project, idx) => (
                <div key={project.id} className="border-b border-[var(--ink)]/20 pb-4 last:border-b-0">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-semibold text-base text-[var(--ink)]">
                      <span className="font-mono-tech text-xs text-[var(--accent)] mr-2">
                        [{String(idx + 1).padStart(2, "0")}]
                      </span>
                      {project.name}
                    </h3>
                    <span className="font-mono-tech text-xs text-[var(--ink-muted)]">
                      {project.category} · {project.year}
                    </span>
                  </div>
                  <p className="text-sm text-[var(--ink-muted)] mt-1">{project.description}</p>
                  <ul className="mt-2 space-y-1 text-sm text-[var(--ink)] list-disc list-inside">
                    {project.highlights.slice(0, 2).map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                  <div className="font-mono-tech text-[11px] uppercase tracking-[0.06em] text-[var(--ink-muted)] mt-2">
                    STACK: {project.tech.join(" / ")}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </dialog>
  );
}
