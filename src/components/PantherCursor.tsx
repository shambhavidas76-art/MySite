"use client";

import { useEffect, useRef, useState } from "react";

const PantherCursor = () => {
  const [mounted, setMounted] = useState(false);
  const cursorRef = useRef<HTMLDivElement>(null);
  const mouse = useRef({ x: 0, y: 0 });
  const target = useRef({ x: 0, y: 0 });

  useEffect(() => {
    setMounted(true);

    const updateMouse = (e: MouseEvent) => {
      target.current = { x: e.clientX, y: e.clientY };
    };

    const animate = () => {
      const t = target.current;
      const s = 0.15;

      mouse.current.x += (t.x - mouse.current.x) * s;
      mouse.current.y += (t.y - mouse.current.y) * s;

      if (cursorRef.current) {
        cursorRef.current.style.left = `${mouse.current.x}px`;
        cursorRef.current.style.top = `${mouse.current.y}px`;
      }

      requestAnimationFrame(animate);
    };

    animate();

    window.addEventListener("mousemove", updateMouse);

    return () => {
      window.removeEventListener("mousemove", updateMouse);
    };
  }, []);

  useEffect(() => {
    if (!mounted) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );

    if (prefersReducedMotion.matches) {
      if (cursorRef.current) {
        cursorRef.current.style.display = "none";
      }
      return;
    }

    if (cursorRef.current) {
      cursorRef.current.style.display = "block";
    }
  }, [mounted]);

  return mounted ? (
    <div
      ref={cursorRef}
      className="fixed pointer-events-none z-50 scale-60 opacity-90 blur-[1px]"
      style={{
        width: "24px",
        height: "24px",
        background: "linear-gradient(135deg, #212121 0%, #000000 100%)",
        borderRadius: "50%",
        transform: "translate(-50%, -50%)",
      }}
    />
  ) : null;
};

export default PantherCursor;