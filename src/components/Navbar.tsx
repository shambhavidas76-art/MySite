"use client";

import { useState } from "react";

export function Navbar() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("shambhavidas76@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <header
      className="sticky top-0 z-40 bg-[--color-surface] px-6 sm:px-8 lg:px-12 py-4 border-b border-[--color-field-hover]"
    >
      <div className="max-w-6xl mx-auto flex items-center justify-between gap-4">
        {/* Centered Name */}
        <a
          href="#top"
          className="group flex items-baseline gap-3 focus:outline-none"
        >
          <span className="font-['Young_Serif',serif] text-2xl text-[--color-accent] group-hover:text-[--color-ink] transition-colors duration-150">
            Shambhavi Das
          </span>
        </a>

        {/* Social Icons */}
        <div className="flex items-center gap-4 text-sm">
          {/* GitHub */}
          <a
            href="https://github.com/shambhavidas76-art"
            target="_blank"
            rel="noopener noreferrer"
            className="group-hover:text-[--color-accent] transition-colors duration-150"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path
                d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.575 0-.285-.013-1.566-.013-3.015 0-.198-.01-1.494-.01-2.989 0-4.956 3.193-8.227 6.918-8.227 4.795 0 8.19 3.192 8.19 8.227 0 1.46-.012 2.868-.012 3.054 0 4.904-3.193 8.192-6.918 8.192-4.793 0-8.233-3.192-8.233-8.227 0-3.208.413-5.63 1.105-7.337 1.794-1.105 3.503-3.736 3.938-5.166.232-.611.03-1.395-.013-2.035 0 0 .672-.002 3.006 1.14 2.298 1.406 5.881 3.89 7.548 5.168 2.334-1.258 4.363-3.077 5.518-5.306 1.063-1.195.857-2.592.5-3.472z"
              />
            </svg>
          </a>

          {/* LinkedIn */}
          <a
            href="https://www.linkedin.com/in/shambhavi-d-ba56093a1/"
            target="_blank"
            rel="noopener noreferrer"
            className="group-hover:text-[--color-accent] transition-colors duration-150"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path
                d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.853-3.037-1.852 0-2.136 1.445-2.136 2.933v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.854 3.37-1.854 4.014 0 4.905 2.282 4.905 5.125 0 2.887-1.783 4.397-4.417 4.397-1.195 0-1.966-.52-2.487-1.296l.001-.003M5.337 7h13.327c.321 0 .612.055.877.157l3.023 2.866C19.791 14.855 18.513 16 16.994 16S3.588 14.855 3.588 13c0-1.253.478-2.09 1.45-2.677l-1.254-1.255C5.03 5.163 5.042 5.055 5.337 5h1.815l.654-1.825c.178-.507.599-.907 1.23-.949 1.517-.116 2.75.796 2.75 2.316v5.718z"
              />
            </svg>
          </a>

          {/* Email */}
          <a
            href="mailto:shambhavidas76@gmail.com"
            className="group-hover:text-[--color-accent] transition-colors duration-150"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path
                d="M22 0h-11l3 8h8l3-8H22v14H2v-14h11v14H2V0zm-7 18l-5-5 1.41-1.41L5 14.17l7.08-7.08L18 7l-7 7 1.37 1.38z"
              />
            </svg>
          </a>
        </div>
      </div>
    </header>
  );
}