"use client";

import { useEffect, useRef } from "react";

const PantherSilhouette = ({
  className,
  weight = "normal",
}: {
  className?: string;
  weight?: "normal" | "light" | "bold";
}) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    // Trigger reflow for animation
    element.style.setProperty("--weight", weight);
    void element.offsetWidth;

    // In reduced motion, just set static opacity
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      element.style.opacity = "0.3";
      element.style.transition = "none";
    } else {
      element.style.opacity = "0.5";
      element.style.transition = "opacity 0.3s ease";
    }
  }, [weight]);

  const svgPaths = {
    normal: `
      <path fill="#212121" d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2Zm6.97 7.48-1.73 3.13.04-.15-1.73-3.13L12 2l3.06 1.86.06.15 3.06-1.86L18.97 7.48ZM12 5.38l-1.58-2.87-1.58 2.87 1.58 2.87 1.58-2.87Zm0 4.34l-1.88 3.15-1.88-3.15Z"/>
    `,
    light: `
      <path fill="#5b4e56" d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2Zm6.97 7.48-1.73 3.13.04-.15-1.73-3.13L12 2l3.06 1.86.06.15 3.06-1.86L18.97 7.48ZM12 5.38l-1.58-2.87-1.58 2.87 1.58 2.87 1.58-2.87Zm0 4.34l-1.88 3.15-1.88-3.15Z"/>
    `,
    bold: `
      <path fill="#000000" d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2Zm6.97 7.48-1.73 3.13.04-.15-1.73-3.13L12 2l3.06 1.86.06.15 3.06-1.86L18.97 7.48ZM12 5.38l-1.58-2.87-1.58 2.87 1.58 2.87 1.58-2.87Zm0 4.34l-1.88 3.15-1.88-3.15Z"/>
  `,
  };

  return (
    <div
      ref={ref}
      className={`absolute ${className} overflow-hidden w-6 h-6 ${className ? className : ""}`}
    >
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
        style={{ width: "100%", height: "100%" }}
      >
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2Zm6.97 7.48-1.73 3.13.04-.15-1.73-3.13L12 2l3.06 1.86.06.15 3.06-1.86L18.97 7.48ZM12 5.38l-1.58-2.87-1.58 2.87 1.58 2.87 1.58-2.87Zm0 4.34l-1.88 3.15-1.88-3.15Z" />
      </svg>
    </div>
  );
};

export default PantherSilhouette;