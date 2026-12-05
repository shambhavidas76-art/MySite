"use client";

import { useEffect, useState } from "react";

const PantherWave = () => {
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
    <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 text-center relative">
      {/* Pink Pantone gradient background */}
      <div className="absolute inset-0">
        <div className="fixed top-0 left-0 right-0 bottom-0 bg-gradient-to-br from-[#e91e63] via-[#ff6b6b] to-[#ff80ab]"></div>
        <div className="grid grid-cols-4 grid-rows-4 gap-2 items-center justify-center">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
            <div
              key={i}
              className="w-5 h-5 rounded-full bg-[#ffffff] opacity-30 animate-pulse"
              style={{ animationDelay: `${(i - 1) * 0.15}s` }}
            />
          ))}
        </div>
      </div>

      {/* Pink Panther - white silhouette with pink accent */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 opacity-0 translate-y-20 transition-all duration-700 ease-out delay-1000">
        <svg
          width="220"
          height="170"
          viewBox="0 0 200 150"
          fill="#ffffff"
        >
          {/* Panther body - white */}
          <ellipse cx="100" cy="80" rx="90" ry="55" fill="#ffffff" opacity="0.9" />
          
          {/* Head curve - pink accent */}
          <path
            d="M20 60
             C20 30 80 10 150 50
             C220 90 230 130 230 150
             C230 155 210 160 170 155"
            fill="#ffffff"
            opacity="0.9"
          />
          
          {/* Ear - pink accent */}
          <path
            d="M130 35
             C120 20 100 25 90 40"
            fill="#e91e63"
            opacity="0.9"
          />
          
          {/* Eye - pink */}
          <circle cx="110" cy="70" r="7" fill="#e91e63" />
          
          {/* Nose */}
          <circle cx="130" cy="85" r="5" fill="#e91e63" />
          
          {/* Smile - pink */}
          <path
            d="M130 95 Q150 100 170 95"
            stroke="#e91e63"
            strokeWidth="2"
            fill="none"
          />
          
          {/* Tail - white with pink tip */}
          <path
            d="M160 80 Q190 30 200 80"
            stroke="#e91e63"
            strokeWidth="2"
            fill="#ffffff"
            strokeLinecap="round"
          />
          
          {/* Legs - white */}
          <path
            d="M80 130 Q70 150 60 160"
            stroke="#e91e63"
            strokeWidth="2"
            fill="#ffffff"
            strokeLinecap="round"
          />
          <path
            d="M150 130 Q160 150 170 160"
            stroke="#e91e63"
            strokeWidth="2"
            fill="#ffffff"
            strokeLinecap="round"
          />
        </svg>

        {/* "Hello!" text in pink */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
          <h3 className="text-4xl font-extrabold tracking-tighter text-[#e91e63] drop-shadow-xl">
            Hello!
          </h3>
          <p className="text-lg max-w-xs mx-auto text-[#000000] mt-2 drop-shadow">
            I'm Shambhavi, second-year engineering student!
          </p>
        </div>
      </div>
    </div>
  );
};

// Keyframes for pulse animation
const pulseKeyframes = `
  @keyframes pulse {
    0%, 100% { opacity: 0.2; transform: scale(1); }
    50% { opacity: 0.4; transform: scale(1.1); }
  }
`;

export default PantherWave;