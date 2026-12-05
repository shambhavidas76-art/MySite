"use client";

import { useEffect, useState } from "react";
import { personal } from "@/data/personal";

const PinkPantherGreeting = () => {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    // Start animation after first render
    const timeout = setTimeout(() => {
      setShown(true);
    }, 500);

    return () => clearTimeout(timeout);
  }, []);

  if (!shown) return null;

  return (
    <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 text-center">
      {/* Pink Panther silhouette */}
      <svg
        width="300"
        height="200"
        viewBox="0 0 300 200"
        fill="#e91e63"
        style={{
          margin: "0 auto",
          display: "block",
        }}
      >
        {/* Head outline */}
        <path
          d="M50 80
               C50 40 120 20 180 50
               C240 80 250 120 250 160
               C250 170 240 180 180 180
               C120 180 50 170 50 140"
          opacity="0.9"
        />
        {/* Ear */}
        <path
          d="M140 30
               C130 10 110 15 100 30"
          opacity="0.9"
        />
        {/* Eye */}
        <circle cx="140" cy="90" r="8" fill="#212121" />
        {/* Nose */}
        <circle cx="160" cy="110" r="5" fill="#212121" />
        {/* Smile */}
        <path
          d="M170 115 Q200 120 230 115"
          stroke="#212121"
          strokeWidth="2"
          fill="none"
        />
        {/* Tail */}
        <path
          d="M250 100 Q280 50 300 100"
          stroke="#e91e63"
          strokeWidth="3"
          fill="none"
          strokeLinecap="round"
        />
        {/* Legs */}
        <path
          d="M180 160 Q170 180 160 190"
          stroke="#212121"
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M220 160 Q230 180 240 190"
          stroke="#212121"
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
        />
      </svg>

      {/* Hello text */}
      <div className="mt-4 text-center">
        <h3 className="text-2xl font-medium text-[--color-ink]">
          Hello! I'm {personal.name}
        </h3>
        <p className="text-[--color-muted] text-lg max-w-xs mx-auto">
          Second-year engineering student at {personal.college} passionate about
          building systems with solid invariants and exploring NLP pipelines in C++ and TypeScript.
        </p>
      </div>
    </div>
  );
};

export default PinkPantherGreeting;