"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import gsap from "@/lib/gsap";

interface MobileNavProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function MobileNav({ isOpen, onClose }: MobileNavProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const linksRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const overlay = overlayRef.current;
    if (!overlay) return;

    if (isOpen) {
      // Slide and fade in overlay
      gsap.to(overlay, {
        xPercent: 100, // Move from -100 to 0 (we change the class translation)
        opacity: 1,
        duration: 0.5,
        ease: "power3.out",
      });

      // Stagger reveal of links
      const links = linksRef.current?.querySelectorAll(".nav-link");
      if (links) {
        gsap.fromTo(
          links,
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.4, stagger: 0.08, delay: 0.15, ease: "power3.out" }
        );
      }
      document.body.style.overflow = "hidden"; // Trap scroll
    } else {
      // Slide and fade out overlay
      gsap.to(overlay, {
        xPercent: 0,
        opacity: 0,
        duration: 0.5,
        ease: "power3.inOut",
      });
      document.body.style.overflow = ""; // Release scroll
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <div
      ref={overlayRef}
      style={{ left: "-100%" }}
      className="fixed inset-y-0 w-full bg-cream z-50 opacity-0 flex flex-col justify-between p-8 md:hidden border-r border-line/40"
    >
      <div className="flex justify-between items-center">
        <span className="font-display font-light text-2xl tracking-widest uppercase text-ink">
          LUMIÈRE
        </span>
        <button
          onClick={onClose}
          className="p-2 -mr-2 text-ink focus:outline-none"
          aria-label="Close menu"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <div ref={linksRef} className="flex flex-col gap-6 text-3xl font-display font-light text-ink mt-8">
        <Link href="/" onClick={onClose} className="nav-link block">
          Home
        </Link>
        <Link href="/collections" onClick={onClose} className="nav-link block">
          Collections
        </Link>
        <Link href="/lookbook" onClick={onClose} className="nav-link block">
          Lookbook
        </Link>
        <Link href="/about" onClick={onClose} className="nav-link block">
          About
        </Link>
      </div>

      <div className="border-t border-line/50 pt-8 flex flex-col gap-4 text-xs tracking-wider uppercase font-body text-charcoal">
        <p>© {new Date().getFullYear()} LUMIÈRE</p>
        <p>Paris — Milan — Tokyo</p>
      </div>
    </div>
  );
}
