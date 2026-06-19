"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { useGSAP } from "@gsap/react";
import gsap from "@/lib/gsap";
import Button from "../ui/Button";
import MagneticButton from "../ui/MagneticButton";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const leftImageRef = useRef<HTMLDivElement>(null);
  const rightImageRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      // 1. Page Load Reveal Timeline
      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

      // Stagger split text elements
      const words = headlineRef.current?.querySelectorAll(".word-wrap span");
      if (words) {
        tl.fromTo(
          words,
          { yPercent: 100 },
          { yPercent: 0, duration: 1.5, stagger: 0.1, delay: 0.4 }
        );
      }

      // Zoom-out images reveal
      tl.fromTo(
        [leftImageRef.current, rightImageRef.current],
        { scale: 1.15 },
        { scale: 1, duration: 2, ease: "power3.out" },
        "<" // start simultaneously with the title reveal
      );

      // Fade up subtitle and buttons
      if (textRef.current) {
        tl.fromTo(
          textRef.current.children,
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 1, stagger: 0.15 },
          "-=1.2" // overlap timeline
        );
      }

      // 2. Parallax Scrolling Effect
      if (leftImageRef.current) {
        gsap.to(leftImageRef.current.querySelector("img"), {
          yPercent: 12,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }

      if (rightImageRef.current) {
        gsap.to(rightImageRef.current.querySelector("img"), {
          yPercent: -8,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      className="relative min-h-[92vh] md:h-screen w-full flex items-center justify-center bg-cream overflow-hidden pt-8 md:pt-0"
    >
      {/* Editorial layout: 2-image split layout */}
      <div className="w-full max-w-[1600px] mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-12 gap-8 items-center h-full relative z-10">
        
        {/* Left Smaller Image (hidden on mobile, visible on tablet+) */}
        <div className="hidden md:block md:col-span-4 relative aspect-[3/4.5] overflow-hidden" ref={leftImageRef}>
          <Image
            src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1920"
            alt="Autumn editorial look"
            fill
            priority
            sizes="33vw"
            className="object-cover object-center will-change-transform"
          />
        </div>

        {/* Center Text Overlap Area */}
        <div className="col-span-1 md:col-span-4 flex flex-col justify-center items-center text-center z-20 md:-mx-16">
          <h1
            ref={headlineRef}
            className="font-display font-light text-ink text-[11vw] md:text-[5.5rem] leading-[0.95] tracking-tight uppercase"
          >
            <div className="word-wrap overflow-hidden inline-block py-1">
              <span className="inline-block will-change-transform">The</span>
            </div>{" "}
            <br className="hidden md:inline" />
            <div className="word-wrap overflow-hidden inline-block py-1">
              <span className="inline-block will-change-transform">Autumn</span>
            </div>{" "}
            <br />
            <div className="word-wrap overflow-hidden inline-block py-1">
              <span className="inline-block will-change-transform">Light</span>
            </div>
          </h1>

          <div ref={textRef} className="mt-8 flex flex-col items-center">
            <p className="font-body text-charcoal text-sm md:text-base uppercase tracking-widest2 max-w-xs leading-relaxed">
              Explore the raw, unhurried beauty of quiet-luxury silhouettes.
            </p>
            <div className="mt-8">
              <MagneticButton>
                <Link href="/collections">
                  <Button variant="primary" className="px-10 py-5">
                    Discover Collection
                  </Button>
                </Link>
              </MagneticButton>
            </div>
          </div>
        </div>

        {/* Right Larger Image */}
        <div className="col-span-1 md:col-span-4 relative aspect-[3/4.5] md:aspect-[3/4.8] overflow-hidden" ref={rightImageRef}>
          <Image
            src="https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=1920"
            alt="Quiet luxury linen dress"
            fill
            priority
            sizes="(max-width: 768px) 100vw, 40vw"
            className="object-cover object-center will-change-transform"
          />
        </div>
      </div>
    </section>
  );
}
