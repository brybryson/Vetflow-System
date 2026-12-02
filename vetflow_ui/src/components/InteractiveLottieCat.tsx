"use client";

import { useState, useRef } from "react";
import Script from "next/script";

export default function InteractiveLottieCat() {
  const [isClickAnimating, setIsClickAnimating] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const handleClick = () => {
    // Prevent stacking/cluttering from rapid clicking
    if (isClickAnimating) return;

    setIsClickAnimating(true);

    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      setIsClickAnimating(false);
    }, 3200);
  };

  return (
    <>
      <Script
        src="https://unpkg.com/@lottiefiles/dotlottie-wc@0.9.14/dist/dotlottie-wc.js"
        type="module"
        strategy="lazyOnload"
      />

      <style jsx global>{`
        .z-text-custom {
          font-family: system-ui, -apple-system, sans-serif;
          font-weight: 800;
          fill: #0f766e;
          opacity: 0;
        }

        @keyframes sleep-z-1 {
          0% {
            transform: translate(15px, 75px) scale(0.45) rotate(0deg);
            opacity: 0;
          }
          20% {
            opacity: 1;
          }
          80% {
            opacity: 1;
          }
          100% {
            transform: translate(35px, 5px) scale(0.95) rotate(15deg);
            opacity: 0;
          }
        }

        @keyframes sleep-z-2 {
          0% {
            transform: translate(15px, 75px) scale(0.3) rotate(0deg);
            opacity: 0;
          }
          20% {
            opacity: 1;
          }
          80% {
            opacity: 1;
          }
          100% {
            transform: translate(-15px, 20px) scale(0.85) rotate(-10deg);
            opacity: 0;
          }
        }

        @keyframes sleep-z-3 {
          0% {
            transform: translate(15px, 75px) scale(0.2) rotate(0deg);
            opacity: 0;
          }
          20% {
            opacity: 1;
          }
          80% {
            opacity: 1;
          }
          100% {
            transform: translate(15px, -10px) scale(0.75) rotate(5deg);
            opacity: 0;
          }
        }

        .animate-z1-custom {
          animation: sleep-z-1 3s ease-out forwards;
        }
        .animate-z2-custom {
          animation: sleep-z-2 3s ease-out 0.4s forwards;
        }
        .animate-z3-custom {
          animation: sleep-z-3 3s ease-out 0.8s forwards;
        }

        .animate-z1-loop {
          animation: sleep-z-1 3s infinite ease-out;
        }
        .animate-z2-loop {
          animation: sleep-z-2 3s infinite ease-out 1s;
        }
        .animate-z3-loop {
          animation: sleep-z-3 3s infinite ease-out 2s;
        }
      `}</style>

      <div
        onClick={handleClick}
        className="relative cursor-pointer pointer-events-auto select-none group w-full h-full"
        title="Click for Z Z Z!"
      >
        {/* SVG Z Z Z Overlay */}
        <div className="absolute inset-0 pointer-events-none z-50 overflow-visible">
          <svg
            viewBox="0 0 200 200"
            className="w-full h-full overflow-visible drop-shadow-sm"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Ambient Loop */}
            <text className="z-text-custom animate-z1-loop" fontSize="24" x="0" y="0">
              Z
            </text>
            <text className="z-text-custom animate-z2-loop" fontSize="18" x="0" y="0">
              Z
            </text>
            <text className="z-text-custom animate-z3-loop" fontSize="13" x="0" y="0">
              Z
            </text>

            {/* Single Clean Click Burst - No Stacking */}
            {isClickAnimating && (
              <g key={Date.now()}>
                <text className="z-text-custom animate-z1-custom" fontSize="26" x="0" y="0">
                  Z
                </text>
                <text className="z-text-custom animate-z2-custom" fontSize="20" x="0" y="0">
                  Z
                </text>
                <text className="z-text-custom animate-z3-custom" fontSize="15" x="0" y="0">
                  Z
                </text>
              </g>
            )}
          </svg>
        </div>

        {/* DotLottie Web Component Element */}
        {/* @ts-ignore */}
        <dotlottie-wc
          src="https://lottie.host/d15375d5-c97b-42d4-a80b-f62fd6d03a32/1tUWMdMNnV.lottie"
          style={{ width: "100%", height: "100%" }}
          autoplay
          loop
        />
      </div>
    </>
  );
}
