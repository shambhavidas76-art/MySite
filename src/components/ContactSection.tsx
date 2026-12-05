"use client";

import { useState } from "react";

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("shambhavidas76@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section
      id="contact"
      className="py-20 px-6 sm:px-8 lg:px-12 max-w-6xl mx-auto w-full bg-[--color-bg] text-[--color-ink]"
    >
      <div className="space-y-3 mb-10">
        <h2 className="font-['Young_Serif',serif] text-3xl sm:text-4xl text-[--color-accent]">
          Contact Me
        </h2>
        <p className="text-base sm:text-lg text-[--color-muted] max-w-[58ch]">
          Open to software engineering internships, research collaborations, and systems projects.
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Left column */}
        <div>
          <div className="space-y-4">
            <div className="p-4 rounded bg-[--color-field-elevated] space-y-3">
              <h3 className="font-['Young_Serif',serif] text-lg text-[--color-accent]">
                Direct Contact
              </h3>
              <p className="text-base text-[--color-ink] leading-relaxed">
                Available for software engineering internships, research collaborations,
                and systems projects starting immediately.
              </p>

              <p className="text-sm text-[--color-muted] leading-relaxed">
                Currently seeking opportunities for internships and graduate research positions.
              </p>
            </div>

            {/* Email copy button */}
            <div>
              <div className="flex items-center justify-between gap-3 pb-3 border-b border-[--color-field-hover]">
                <span className="font-medium text-[--color-accent]">
                  shambhavidas76@gmail.com
                </span>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="px-3 py-1.5 rounded text-sm text-[--color-accent] hover:text-[#ff80ab] transition-colors duration-150 cursor-pointer"
                >
                  {copied ? "Copied!" : "Copy"}
                </button>
              </div>

              <p className="text-xs text-[--color-muted]">
                Copy email address to clipboard
              </p>
            </div>
          </div>
        </div>

        {/* Right column */}
        <div>
          <div className="space-y-4">
            {/* GitHub card */}
            <div className="p-4 rounded bg-[--color-field-elevated] space-y-3">
              <div className="flex items-center gap-3">
                <a
                  href="https://github.com/shambhavidas76-art"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-lg bg-[--color-accent] flex items-center justify-center text-[--color-accent-ink] text-lg font-bold"
                >
                  GH
                </a>
                <div>
                  <h4 className="font-medium text-[--color-accent]">
                    GitHub Profile
                  </h4>
                  <p className="text-sm text-[--color-muted]">
                    View repositories
                  </p>
                </div>
              </div>

              <div className="space-y-2 pt-2">
                <a
                  href="https://github.com/shambhavidas76-art"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-[--color-accent] hover:underline hover:underline-offset-4 transition-colors duration-150"
                >
                  Browse Code
                </a>
              </div>
            </div>

            {/* LinkedIn card */}
            <div className="p-4 rounded bg-[--color-field-elevated] space-y-3">
              <div className="flex items-center gap-3">
                <a
                  href="https://www.linkedin.com/in/shambhavi-d-ba56093a1/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-lg bg-[--color-accent] flex items-center justify-center text-[--color-accent-ink] text-lg font-bold"
                >
                  SD
                </a>
                <div>
                  <h4 className="font-medium text-[--color-accent]">
                    Shambhavi Das
                  </h4>
                  <p className="text-sm text-[--color-muted]">
                    Undergraduate Engineer
                  </p>
                </div>
              </div>

              <div className="space-y-2 pt-2">
                <p className="text-sm text-[--color-muted]">
                  Direct response within 24 hours
                </p>
              </div>
            </div>

            {/* Email card */}
            <div className="p-4 rounded bg-[--color-field-elevated] space-y-3">
              <div className="flex items-center gap-3">
                <a
                  href="mailto:shambhavidas76@gmail.com"
                  className="w-10 h-10 rounded-lg bg-[--color-accent] flex items-center justify-center text-[--color-accent-ink] text-lg font-bold"
                >
                  E
                </a>
                <div>
                  <h4 className="font-medium text-[--color-accent]">
                    Send Email
                  </h4>
                  <p className="text-sm text-[--color-muted]">
                    shambhavidas76@gmail.com
                  </p>
                </div>
              </div>

              <div className="space-y-2 pt-2">
                <a
                  href="mailto:shambhavidas76@gmail.com"
                  className="flex items-center gap-2 text-[--color-accent] hover:underline hover:underline-offset-4 transition-colors duration-150"
                >
                  Mail Me
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}