"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { useGSAP } from "@gsap/react";
import gsap from "@/lib/gsap";
import Button from "@/components/ui/Button";

export default function AboutPage() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      // Fade-up animation for about story segments
      const animateElements = containerRef.current?.querySelectorAll(".fade-up-element");
      if (animateElements) {
        gsap.fromTo(
          animateElements,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1,
            stagger: 0.15,
            ease: "power3.out",
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top 80%",
            },
          }
        );
      }

      // Parallax scrolling on the big mid-banner
      const bannerImg = containerRef.current?.querySelector(".parallax-banner img");
      if (bannerImg) {
        gsap.to(bannerImg, {
          yPercent: 15,
          ease: "none",
          scrollTrigger: {
            trigger: ".parallax-banner",
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });
      }
    },
    { scope: containerRef }
  );

  return (
    <div ref={containerRef} className="bg-cream py-16 md:py-28 min-h-screen">
      <div className="max-w-[1600px] mx-auto px-6 md:px-12">
        
        {/* Intro */}
        <div className="fade-up-element flex flex-col items-center justify-center text-center max-w-3xl mx-auto mb-24">
          <span className="text-[10px] uppercase tracking-widest2 font-body font-medium text-clay">
            Our Story
          </span>
          <h1 className="font-display font-light text-4xl md:text-6xl text-ink uppercase tracking-wide mt-4">
            Lumière
          </h1>
          <p className="font-display italic font-light text-lg md:text-2xl text-charcoal mt-6 leading-relaxed">
            "We do not design clothing for seasons. We design garments to receive the autumn light and capture the winter wind."
          </p>
          <div className="h-[1px] w-12 bg-line mt-8" />
        </div>

        {/* Narrative & Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center mb-28">
          {/* Narrative Text */}
          <div className="fade-up-element lg:col-span-6 flex flex-col gap-6 text-charcoal font-body text-xs md:text-sm leading-relaxed pr-6">
            <h2 className="font-display font-light text-2xl md:text-3xl text-ink uppercase tracking-wide mb-2">
              The Integrity of Material
            </h2>
            <p>
              LUMIÈRE was founded in Paris as an atelier study in 2024. Our goal was simple yet rigorous: to eliminate unnecessary detailing and return the focus entirely to fabric integrity, drape posture, and tactile experience.
            </p>
            <p>
              We source our wool from historic, water-powered mills in Biella, Italy, and spin our cashmeres from organic farms in Inner Mongolia. Each coat undergoes a 48-hour hand-cutting process to ensure standard seam lines that rest naturally on the shoulder.
            </p>
            <p>
              We believe in slow design. We release only two collections a year, focusing on custom wool, unlined cashmeres, and sculptural accessories that last for decades rather than seasons.
            </p>
          </div>
          
          {/* Image */}
          <div className="fade-up-element lg:col-span-6 relative aspect-[4/3] bg-bone border border-line/20 overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?q=80&w=1600"
              alt="Tailoring atelier"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover object-center"
            />
          </div>
        </div>

        {/* Parallax Mid Banner */}
        <div className="parallax-banner relative w-full h-[50vh] md:h-[65vh] overflow-hidden mb-28 bg-bone border-y border-line/20">
          <Image
            src="https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=1600"
            alt="Tailoring materials study"
            fill
            sizes="100vw"
            className="object-cover object-center scale-[1.1] will-change-transform"
          />
          <div className="absolute inset-0 bg-ink/20" />
          <div className="absolute inset-0 flex items-center justify-center">
            <h3 className="font-display font-light text-2xl md:text-4xl text-cream uppercase tracking-widest text-center px-6">
              Time, Space & Posture
            </h3>
          </div>
        </div>

        {/* Brand values grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 pb-12">
          
          {/* Craftsmanship */}
          <div className="fade-up-element flex flex-col gap-4">
            <div className="relative aspect-[4/3] overflow-hidden bg-bone border border-line/20 mb-4">
              <Image
                src="https://images.unsplash.com/photo-1581044777550-4cfa60707c03?q=80&w=1600"
                alt="Fine stitching detail"
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover object-center"
              />
            </div>
            <h4 className="text-xs uppercase tracking-widest2 font-body font-bold text-ink">
              01 — Craftsmanship
            </h4>
            <p className="font-body text-charcoal text-xs md:text-sm leading-relaxed">
              Every curve, seam, and pocket is measured to the millimeter. Our garments are stitched in limited batches by multi-generational tailors who understand how clothes live on the body.
            </p>
          </div>

          {/* Sustainability */}
          <div className="fade-up-element flex flex-col gap-4">
            <div className="relative aspect-[4/3] overflow-hidden bg-bone border border-line/20 mb-4">
              <Image
                src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?q=80&w=1600"
                alt="Natural fabric yarn"
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover object-center"
              />
            </div>
            <h4 className="text-xs uppercase tracking-widest2 font-body font-bold text-ink">
              02 — Sustainability
            </h4>
            <p className="font-body text-charcoal text-xs md:text-sm leading-relaxed">
              We design to limit excess. By utilizing 100% natural, biodegradable fibers and strictly manufacturing on demand, we avoid inventory surpluses and respect our ecological footprint.
            </p>
          </div>

          {/* Timelessness */}
          <div className="fade-up-element flex flex-col gap-4">
            <div className="relative aspect-[4/3] overflow-hidden bg-bone border border-line/20 mb-4">
              <Image
                src="https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=1600"
                alt="Garments display"
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover object-center"
              />
            </div>
            <h4 className="text-xs uppercase tracking-widest2 font-body font-bold text-ink">
              03 — Timelessness
            </h4>
            <p className="font-body text-charcoal text-xs md:text-sm leading-relaxed">
              Quiet luxury is an investment in durability. Our neutral colors, clean profiles, and robust stitchings are created to outlive visual trends and remain relevant for decades.
            </p>
          </div>

        </div>

        {/* CTA to Shop */}
        <div className="fade-up-element mt-16 text-center">
          <Link href="/collections">
            <Button variant="primary" className="px-10 py-5">
              Explore the Collections
            </Button>
          </Link>
        </div>

      </div>
    </div>
  );
}
