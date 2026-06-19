"use client";

import React, { useRef, useEffect } from "react";
import gsap from "@/lib/gsap";

interface MagneticButtonProps {
  children: React.ReactElement;
}

export default function MagneticButton({ children }: MagneticButtonProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Search for a child that contains classes
    const child = container.firstElementChild;
    if (!child) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;

      // Animate the button content
      gsap.to(child, {
        x: x * 0.35,
        y: y * 0.35,
        duration: 0.3,
        ease: "power3.out",
      });

      // Animate the outer container container
      gsap.to(container, {
        x: x * 0.15,
        y: y * 0.15,
        duration: 0.3,
        ease: "power3.out",
      });
    };

    const handleMouseLeave = () => {
      gsap.to([child, container], {
        x: 0,
        y: 0,
        duration: 0.5,
        ease: "elastic.out(1, 0.5)",
      });
    };

    container.addEventListener("mousemove", handleMouseMove);
    container.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      container.removeEventListener("mousemove", handleMouseMove);
      container.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return (
    <div ref={containerRef} className="inline-block">
      {children}
    </div>
  );
}
