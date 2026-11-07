"use client";

import { useState } from "react";

export function Navbar() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("shambhavidas4326@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#0d060b] px-6 sm:px-8 lg:px-12 py-5">
      <div className="max-w-6xl mx-auto flex items-center justify-between gap-6">
        <a
          href="#top"
          className="group flex items-baseline gap-3 focus:outline-none"
        >
          <span className="font-['Young_Serif',serif] text-2xl text-white group-hover:text-[#ff488b] transition-colors duration-150">
            Shambhavi Das
          </span>
          <span className="hidden sm:inline text-sm text-[#a69aa3]">
            SRM University · CGPA 9.84
          </span>
        </a>

        <nav className="flex items-center gap-6 text-sm text-[#a69aa3]">
          <a
            href="#work"
            className="hidden md:inline hover:text-white transition-colors duration-150"
          >
            Work
          </a>
          <a
            href="#academics"
            className="hidden md:inline hover:text-white transition-colors duration-150"
          >
            Academics
          </a>
          <a
            href="#skills"
            className="hidden md:inline hover:text-white transition-colors duration-150"
          >
            Stack
          </a>
          <a
            href="#about"
            className="hidden lg:inline hover:text-white transition-colors duration-150"
          >
            Philosophy
          </a>

          <button
            type="button"
            onClick={handleCopyEmail}
            className="px-4 py-2 rounded bg-[#23111f] hover:bg-[#ff488b] text-white hover:text-[#000000] text-sm font-medium transition-colors duration-150 cursor-pointer min-h-[40px]"
          >
            {copied ? "Email Copied" : "Copy Email"}
          </button>
        </nav>
      </div>
    </header>
  );
}
