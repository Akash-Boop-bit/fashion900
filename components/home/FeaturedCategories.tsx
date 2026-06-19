"use client";

import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { useGSAP } from "@gsap/react";
import gsap from "@/lib/gsap";
import { ArrowUpRight } from "lucide-react";

export default function FeaturedCategories() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const tiles = containerRef.current?.querySelectorAll(".category-tile");
      if (tiles) {
        gsap.fromTo(
          tiles,
          { y: 60, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1,
            stagger: 0.15,
            ease: "power3.out",
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top 80%",
              end: "bottom 20%",
              toggleActions: "play none none none",
            },
          }
        );
      }
    },
    { scope: containerRef }
  );

  return (
    <section ref={containerRef} className="py-24 md:py-36 bg-cream border-t border-line/30 relative z-10">
      <div className="max-w-[1600px] mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="mb-16">
          <span className="text-[10px] uppercase tracking-widest2 font-body font-medium text-clay">
            Categories
          </span>
          <h2 className="font-display font-light text-4xl md:text-5xl text-ink mt-3">
            Explore the Segments
          </h2>
        </div>

        {/* Asymmetric Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* Left Column: Womenswear (Large, Spans 7 columns) */}
          <Link
            href="/collections/womens-outerwear"
            className="category-tile col-span-1 md:col-span-7 group block relative overflow-hidden aspect-[4/5] bg-bone border border-line/20"
          >
            <div className="absolute inset-0 z-0">
              <Image
                src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=1200"
                alt="Womenswear Collection"
                fill
                sizes="(max-width: 768px) 100vw, 60vw"
                className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-ink/10 group-hover:bg-ink/20 transition-colors duration-500" />
            </div>

            {/* Labels */}
            <div className="absolute inset-0 p-8 flex flex-col justify-between z-10 text-white">
              <div className="flex justify-end">
                <div className="w-10 h-10 rounded-full border border-white/30 flex items-center justify-center bg-black/10 group-hover:bg-cream group-hover:text-ink group-hover:border-cream transition-all duration-500 transform group-hover:rotate-45">
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </div>
              <div>
                <span className="text-[9px] uppercase tracking-widest2 font-body font-medium text-cream/70">
                  Segment 01
                </span>
                <h3 className="font-display font-light text-3xl md:text-4xl uppercase mt-2">
                  Womenswear
                </h3>
              </div>
            </div>
          </Link>

          {/* Right Column: Menswear and Accessories Stack (Spans 5 columns) */}
          <div className="col-span-1 md:col-span-5 flex flex-col gap-8">
            
            {/* Menswear Card */}
            <Link
              href="/collections/menswear"
              className="category-tile group block relative overflow-hidden flex-grow aspect-[4/2.3] bg-bone border border-line/20"
            >
              <div className="absolute inset-0 z-0">
                <Image
                  src="https://images.unsplash.com/photo-1490578474895-699cd4e2cf59?q=80&w=1200"
                  alt="Menswear Collection"
                  fill
                  sizes="(max-width: 768px) 100vw, 40vw"
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-ink/10 group-hover:bg-ink/20 transition-colors duration-500" />
              </div>

              {/* Labels */}
              <div className="absolute inset-0 p-6 flex flex-col justify-between z-10 text-white">
                <div className="flex justify-end">
                  <div className="w-8 h-8 rounded-full border border-white/30 flex items-center justify-center bg-black/10 group-hover:bg-cream group-hover:text-ink group-hover:border-cream transition-all duration-500 transform group-hover:rotate-45">
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </div>
                </div>
                <div>
                  <span className="text-[9px] uppercase tracking-widest2 font-body font-medium text-cream/70">
                    Segment 02
                  </span>
                  <h3 className="font-display font-light text-2xl uppercase mt-1">
                    Menswear
                  </h3>
                </div>
              </div>
            </Link>

            {/* Accessories Card */}
            <Link
              href="/collections/accessories"
              className="category-tile group block relative overflow-hidden flex-grow aspect-[4/2.3] bg-bone border border-line/20"
            >
              <div className="absolute inset-0 z-0">
                <Image
                  src="https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=1200"
                  alt="Accessories Collection"
                  fill
                  sizes="(max-width: 768px) 100vw, 40vw"
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-ink/10 group-hover:bg-ink/20 transition-colors duration-500" />
              </div>

              {/* Labels */}
              <div className="absolute inset-0 p-6 flex flex-col justify-between z-10 text-white">
                <div className="flex justify-end">
                  <div className="w-8 h-8 rounded-full border border-white/30 flex items-center justify-center bg-black/10 group-hover:bg-cream group-hover:text-ink group-hover:border-cream transition-all duration-500 transform group-hover:rotate-45">
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </div>
                </div>
                <div>
                  <span className="text-[9px] uppercase tracking-widest2 font-body font-medium text-cream/70">
                    Segment 03
                  </span>
                  <h3 className="font-display font-light text-2xl uppercase mt-1">
                    Accessories
                  </h3>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
