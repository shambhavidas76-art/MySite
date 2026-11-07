"use client";

import { useState } from "react";
import { personal } from "@/data/personal";

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(personal.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className="py-20 px-6 sm:px-8 lg:px-12 max-w-6xl mx-auto w-full">
      <div className="grid lg:grid-cols-12 gap-10 items-start">
        {/* Left Column (5 cols): Statement */}
        <div className="lg:col-span-5 space-y-4">
          <h2 className="font-['Young_Serif',serif] text-3xl sm:text-4xl text-white leading-tight">
            Open for Inquiries
          </h2>
          <p className="text-lg sm:text-xl text-white font-medium leading-relaxed max-w-[50ch]">
            Open to software engineering internships, research collaborations, and systems projects starting immediately.
          </p>
          <p className="text-sm text-[#a69aa3] leading-relaxed max-w-[50ch]">
            Available for technical coding assessments, algorithmic interviews, and project discussions.
          </p>
        </div>

        {/* Empty Spacer Column (2 cols) */}
        <div className="hidden lg:block lg:col-span-2" />

        {/* Right Column (5 cols): Direct Channels Card */}
        <div className="lg:col-span-5 space-y-6 p-6 sm:p-8 rounded-xl bg-[#170b13]">
          <div className="flex items-center justify-between gap-4">
            <div className="w-12 h-12 rounded-lg bg-[#ff488b] text-[#000000] flex items-center justify-center font-['Young_Serif',serif] text-xl font-bold">
              SD
            </div>
            <button
              type="button"
              onClick={handleCopy}
              className="btn-primary px-4 py-2 rounded text-sm font-semibold transition-colors duration-150 cursor-pointer min-h-[40px]"
            >
              {copied ? "Address Copied" : "Copy Email"}
            </button>
          </div>

          <div className="space-y-3">
            <div className="text-sm text-[#a69aa3]">
              Direct Contact Channels
            </div>
            <div className="space-y-2">
              <a
                href={`mailto:${personal.email}`}
                className="block text-base sm:text-lg text-white hover:text-[#ff488b] transition-colors duration-150 underline underline-offset-4"
              >
                {personal.email}
              </a>
              <a
                href={personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="block text-base sm:text-lg text-white hover:text-[#ff488b] transition-colors duration-150 underline underline-offset-4"
              >
                LinkedIn Profile
              </a>
              <a
                href={personal.github}
                target="_blank"
                rel="noopener noreferrer"
                className="block text-base sm:text-lg text-white hover:text-[#ff488b] transition-colors duration-150 underline underline-offset-4"
              >
                GitHub Profile
              </a>
            </div>
          </div>

          <div className="text-sm text-[#a69aa3] pt-2">
            Location: {personal.location} · Direct response within 24 hours
          </div>
        </div>
      </div>
    </section>
  );
}
