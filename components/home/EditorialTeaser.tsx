"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { useGSAP } from "@gsap/react";
import gsap from "@/lib/gsap";
import Button from "../ui/Button";

export default function EditorialTeaser() {
  const containerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);

  useGSAP(
    () => {
      if (imageRef.current) {
        gsap.fromTo(
          imageRef.current,
          { scale: 1.0 },
          {
            scale: 1.1,
            ease: "none",
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      }
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      className="relative h-[80vh] md:h-screen w-full overflow-hidden flex items-center bg-bone border-t border-line/30 z-10"
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          ref={imageRef}
          src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?q=80&w=1920"
          alt="Editorial Lookbook teaser"
          fill
          sizes="100vw"
          className="object-cover object-center will-change-transform"
        />
        <div className="absolute inset-0 bg-ink/25" />
      </div>

      {/* Content Overlay */}
      <div className="max-w-[1600px] mx-auto px-6 md:px-12 w-full relative z-10 flex justify-end">
        <div className="bg-cream/95 backdrop-blur-md p-8 md:p-16 max-w-xl border border-line/30 flex flex-col items-start gap-6">
          <span className="text-[10px] uppercase tracking-widest2 font-body font-medium text-clay">
            Lookbook
          </span>
          <h2 className="font-display font-light text-3xl md:text-4xl text-ink leading-tight">
            Chasing the Raw Winter Light
          </h2>
          <p className="font-body text-charcoal text-xs md:text-sm leading-relaxed">
            Discover a visual study of wind, silhouettes, and heavy materials. Our Autumn/Winter lookbook showcases quiet luxury outerwear crafted in Parisian ateliers.
          </p>
          <Link href="/lookbook" className="mt-2">
            <Button variant="primary">
              View the Lookbook
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
