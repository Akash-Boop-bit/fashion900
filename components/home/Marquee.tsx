"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "@/lib/gsap";

export default function Marquee() {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const track = trackRef.current;
      if (!track) return;

      // Animate track translation by -50% for seamless looping
      gsap.to(track, {
        xPercent: -50,
        repeat: -1,
        duration: 18,
        ease: "none",
      });
    },
    { scope: containerRef }
  );

  const words = ["TIMELESS", "REFINED", "CONSIDERED", "LUMIÈRE"];
  // Repeat words enough times to fill screens of various sizes
  const repeatedWords = Array(6).fill(words).flat();

  return (
    <div
      ref={containerRef}
      className="w-full overflow-hidden border-y border-line py-6 bg-cream select-none relative z-10"
    >
      <div ref={trackRef} className="flex whitespace-nowrap will-change-transform w-max">
        <div className="flex gap-16 px-8 items-center">
          {repeatedWords.map((word, idx) => (
            <span
              key={`marquee-1-${idx}`}
              className="text-xs uppercase tracking-widest2 font-body font-medium text-ink flex items-center gap-16"
            >
              {word}
              <span className="text-clay">•</span>
            </span>
          ))}
        </div>
        <div className="flex gap-16 px-8 items-center" aria-hidden="true">
          {repeatedWords.map((word, idx) => (
            <span
              key={`marquee-2-${idx}`}
              className="text-xs uppercase tracking-widest2 font-body font-medium text-ink flex items-center gap-16"
            >
              {word}
              <span className="text-clay">•</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
