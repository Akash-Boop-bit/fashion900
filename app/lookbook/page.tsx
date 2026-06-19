"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { useGSAP } from "@gsap/react";
import gsap from "@/lib/gsap";
import Button from "@/components/ui/Button";

const looks = [
  {
    id: "look-01",
    lookNum: "Look 01",
    title: "The Drape and Shadow",
    description: "Symmetrical lines meeting fluid silhouettes. A study of heavy wool and light cotton under natural skies.",
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=1920",
    link: "/product/limited-atelier-silk-dress",
    productName: "Limited Atelier Silk Dress",
  },
  {
    id: "look-02",
    lookNum: "Look 02",
    title: "Chasing the Raw Wind",
    description: "Tailored structures built for transition. Capturing the movement of Italian double-faced fabrics in raw weather.",
    image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?q=80&w=1920",
    link: "/product/the-wool-overcoat-stone",
    productName: "The Wool Overcoat in Stone",
  },
  {
    id: "look-03",
    lookNum: "Look 03",
    title: "Urban Architecture",
    description: "Clean angles meeting modern proportions. Minimalist outerwear that defines presence through absence.",
    image: "https://images.unsplash.com/photo-1475180098004-ca77a66827be?q=80&w=1920",
    link: "/product/the-tailored-trench-sand",
    productName: "The Tailored Trench",
  },
  {
    id: "look-04",
    lookNum: "Look 04",
    title: "Internal Light Study",
    description: "Soft grade-A knitwear layering that catches subtle winter glows inside. Warmth, unhurried and quiet.",
    image: "https://images.unsplash.com/photo-1490114538077-0a7f8cb49891?q=80&w=1920",
    link: "/product/oversized-cashmere-crew",
    productName: "Oversized Cashmere Crew",
  },
];

export default function LookbookPage() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      // Apply parallax scrolling to each look section
      const sections = containerRef.current?.querySelectorAll(".look-section");
      
      sections?.forEach((section) => {
        const image = section.querySelector(".look-image");
        const content = section.querySelector(".look-content");

        // Parallax image shift
        if (image) {
          gsap.to(image, {
            yPercent: 10,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          });
        }

        // Fade up text details
        if (content) {
          gsap.fromTo(
            content.children,
            { y: 40, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 1,
              stagger: 0.15,
              ease: "power3.out",
              scrollTrigger: {
                trigger: section,
                start: "top 70%",
              },
            }
          );
        }
      });
    },
    { scope: containerRef }
  );

  return (
    <div ref={containerRef} className="bg-cream">
      {/* Intro section */}
      <section className="py-24 md:py-36 text-center select-none border-b border-line/40 max-w-4xl mx-auto px-6">
        <span className="text-[10px] uppercase tracking-widest2 font-body font-medium text-clay">
          Lookbook 26/AW
        </span>
        <h1 className="font-display font-light text-4xl md:text-6xl text-ink uppercase tracking-wide mt-4">
          Wear the Light
        </h1>
        <p className="font-body text-charcoal text-sm md:text-base mt-6 max-w-xl mx-auto leading-relaxed">
          A visual exploration of form and illumination. Our Autumn/Winter lookbook studies quiet-luxury outerwear, structured layering, and premium knitwear milled in Biella and Kyoto.
        </p>
        <div className="h-[1px] w-12 bg-line mx-auto mt-8" />
      </section>

      {/* Alternating looks list */}
      <div className="flex flex-col">
        {looks.map((look, index) => {
          const isEven = index % 2 === 0;
          return (
            <section
              key={look.id}
              className="look-section relative min-h-[90vh] md:h-screen w-full flex items-center py-16 md:py-0 overflow-hidden border-b border-line/30"
            >
              {/* Layout Container */}
              <div className="max-w-[1600px] mx-auto px-6 md:px-12 w-full grid grid-cols-1 md:grid-cols-12 gap-12 items-center z-10 relative">
                
                {/* Image Column */}
                <div
                  className={`col-span-1 md:col-span-7 overflow-hidden relative aspect-[3/4.5] md:aspect-[3/4.2] bg-bone border border-line/20 ${
                    isEven ? "md:order-1" : "md:order-2 md:col-start-6"
                  }`}
                >
                  <Image
                    src={look.image}
                    alt={look.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 60vw"
                    className="look-image object-cover object-center scale-[1.05] will-change-transform"
                  />
                </div>

                {/* Content Details Column */}
                <div
                  className={`look-content col-span-1 md:col-span-4 flex flex-col items-start gap-4 md:gap-6 ${
                    isEven
                      ? "md:order-2 md:col-start-9"
                      : "md:order-1 md:col-start-2"
                  }`}
                >
                  <span className="text-[10px] uppercase tracking-widest2 font-body font-semibold text-clay bg-bone px-2.5 py-0.5 border border-line">
                    {look.lookNum}
                  </span>
                  
                  <h2 className="font-display font-light text-3xl md:text-4xl text-ink uppercase tracking-wide leading-tight">
                    {look.title}
                  </h2>
                  
                  <p className="font-body text-charcoal text-xs md:text-sm leading-relaxed">
                    {look.description}
                  </p>
                  
                  <div className="pt-2 flex flex-col gap-2">
                    <span className="text-[9px] uppercase tracking-widest2 font-body text-charcoal/50">
                      Featuring
                    </span>
                    <Link
                      href={look.link}
                      className="text-xs uppercase tracking-wider font-body font-semibold text-ink hover:text-clay transition-colors border-b border-ink/40 pb-0.5"
                    >
                      {look.productName}
                    </Link>
                  </div>
                </div>

              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
