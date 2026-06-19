"use client";

import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import collectionsData from "@/data/collections.json";
import { useGSAP } from "@gsap/react";
import gsap from "@/lib/gsap";

export default function CollectionsPage() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const cards = containerRef.current?.querySelectorAll(".collection-card");
      if (cards) {
        gsap.fromTo(
          cards,
          { y: 50, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1.2,
            stagger: 0.12,
            ease: "power3.out",
          }
        );
      }
    },
    { scope: containerRef }
  );

  return (
    <div ref={containerRef} className="py-16 md:py-28 bg-cream min-h-screen">
      <div className="max-w-[1600px] mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="mb-16 text-center md:text-left">
          <span className="text-[10px] uppercase tracking-widest2 font-body font-medium text-clay">
            Lumière
          </span>
          <h1 className="font-display font-light text-4xl md:text-6xl text-ink mt-3 uppercase tracking-wide">
            The Collections
          </h1>
          <p className="font-body text-charcoal text-sm md:text-base mt-4 max-w-xl leading-relaxed">
            Carefully curated segments featuring double-faced wool, grade-A cashmere, sculptural leather, and limited atelier releases.
          </p>
        </div>

        {/* Collections Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {collectionsData.map((collection) => (
            <Link
              key={collection.id}
              href={`/collections/${collection.slug}`}
              className="collection-card group block relative aspect-[4/5] overflow-hidden bg-bone border border-line/20"
            >
              {/* Background Image */}
              <div className="absolute inset-0 z-0">
                <Image
                  src={collection.image}
                  alt={collection.name}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-ink/20 group-hover:bg-ink/30 transition-colors duration-500" />
              </div>

              {/* Text overlays */}
              <div className="absolute inset-0 p-8 flex flex-col justify-between z-10 text-white">
                <span className="text-[10px] uppercase tracking-widest2 font-body font-medium text-cream/70 self-end">
                  Explore
                </span>
                <div>
                  <h2 className="font-display font-light text-2xl md:text-3xl uppercase tracking-wider">
                    {collection.name}
                  </h2>
                  <p className="text-[11px] font-body text-cream/80 mt-2 max-w-xs font-light line-clamp-2 leading-relaxed">
                    {collection.description}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
