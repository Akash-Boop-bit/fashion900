"use client";

import React, { useCallback, useRef } from "react";
import Link from "next/link";
import useEmblaCarousel from "embla-carousel-react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import productsData from "@/data/products.json";
import ProductCard from "../product/ProductCard";
import { useGSAP } from "@gsap/react";
import gsap from "@/lib/gsap";

export default function NewArrivals() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Filter for products that are new arrivals
  const newProducts = productsData.filter((product) => product.isNew).slice(0, 8);

  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    containScroll: "trimSnaps",
    dragFree: true,
  });

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  useGSAP(
    () => {
      // Fade-up carousel entrance
      gsap.fromTo(
        containerRef.current,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 80%",
          },
        }
      );
    },
    { scope: containerRef }
  );

  return (
    <section ref={containerRef} className="py-24 md:py-36 bg-cream border-t border-line/30 relative z-10">
      <div className="max-w-[1600px] mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="flex justify-between items-end mb-16">
          <div>
            <span className="text-[10px] uppercase tracking-widest2 font-body font-medium text-clay">
              New Arrivals
            </span>
            <h2 className="font-display font-light text-4xl md:text-5xl text-ink mt-3">
              Just In
            </h2>
          </div>
          
          <div className="flex items-center gap-4">
            <Link
              href="/collections"
              className="text-xs uppercase tracking-widest2 font-body font-semibold text-ink hover:text-clay transition-colors underline-hover mr-4 hidden sm:block"
            >
              View All
            </Link>
            
            {/* Carousel Navigation */}
            <div className="flex gap-2">
              <button
                onClick={scrollPrev}
                className="w-10 h-10 border border-line flex items-center justify-center text-ink hover:bg-bone hover:border-ink transition-colors duration-300 focus:outline-none"
                aria-label="Previous slide"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                onClick={scrollNext}
                className="w-10 h-10 border border-line flex items-center justify-center text-ink hover:bg-bone hover:border-ink transition-colors duration-300 focus:outline-none"
                aria-label="Next slide"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Embla Slider viewport */}
        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex -ml-6 select-none">
            {newProducts.map((product) => (
              <div
                key={product.id}
                className="flex-[0_0_80%] sm:flex-[0_0_45%] lg:flex-[0_0_25%] pl-6 min-w-0"
              >
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </div>
        
        {/* Mobile View All Link */}
        <div className="mt-10 text-center sm:hidden">
          <Link
            href="/collections"
            className="inline-block text-xs uppercase tracking-widest2 font-body font-semibold text-ink hover:text-clay transition-colors underline-hover"
          >
            View All
          </Link>
        </div>
      </div>
    </section>
  );
}
