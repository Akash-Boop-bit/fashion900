"use client";

import { useState, useEffect } from "react";

const pressQuotes = [
  {
    quote: "Quietly the most beautiful collection of the season.",
    source: "VOGUE",
  },
  {
    quote: "Understated elegance at its finest. Lumière defines the future of quiet luxury.",
    source: "ELLE",
  },
  {
    quote: "A masterclass in tailoring, fabric selection, and raw material integrity.",
    source: "i-D",
  },
];

export default function PressStrip() {
  const [index, setIndex] = useState(0);
  const [fade, setFade] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setFade(false);
      setTimeout(() => {
        setIndex((prevIndex) => (prevIndex + 1) % pressQuotes.length);
        setFade(true);
      }, 500); // fade out length
    }, 6000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-20 md:py-28 bg-cream border-t border-line/30 flex flex-col gap-12 items-center justify-center text-center z-10 relative">
      <div className="max-w-3xl mx-auto px-6">
        <span className="text-[10px] uppercase tracking-widest2 font-body font-medium text-clay">
          Press
        </span>

        {/* Rotating quote */}
        <div className="min-h-[120px] md:min-h-[100px] flex items-center justify-center mt-6">
          <blockquote
            className={`transition-opacity duration-500 ease-in-out ${
              fade ? "opacity-100" : "opacity-0"
            }`}
          >
            <p className="font-display italic font-light text-xl md:text-2xl text-ink leading-relaxed">
              "{pressQuotes[index].quote}"
            </p>
            <cite className="block text-[10px] uppercase tracking-widest2 font-body font-semibold text-charcoal/70 not-italic mt-4">
              — {pressQuotes[index].source}
            </cite>
          </blockquote>
        </div>
      </div>

      {/* Press wordmarks */}
      <div className="w-full max-w-[1600px] mx-auto px-6 md:px-12 border-t border-line/30 pt-10">
        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-40">
          {["VOGUE", "ELLE", "i-D", "GQ", "HYPEBEAST"].map((pressName, idx) => (
            <span
              key={idx}
              className="font-display font-light text-sm md:text-base tracking-[0.3em] uppercase text-charcoal"
            >
              {pressName}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
