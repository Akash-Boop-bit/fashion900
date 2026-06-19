"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "@/lib/gsap";

export default function Cursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    // Check if device supports touch
    const isTouchDevice = "ontouchstart" in window || navigator.maxTouchPoints > 0;
    if (isTouchDevice || window.innerWidth < 768) return;

    const cursor = cursorRef.current;
    if (!cursor) return;

    // Hide standard cursor
    document.documentElement.classList.add("custom-cursor-active");

    const xSetter = gsap.quickSetter(cursor, "x", "px");
    const ySetter = gsap.quickSetter(cursor, "y", "px");

    const handleMouseMove = (e: MouseEvent) => {
      if (!isVisible) setIsVisible(true);
      // Offset by half of cursor width/height (10px) to center it
      xSetter(e.clientX - 10);
      ySetter(e.clientY - 10);
    };

    const handleMouseEnterInteractive = () => {
      gsap.to(cursor, {
        scale: 2.2,
        backgroundColor: "rgba(184, 137, 107, 0.15)",
        borderColor: "var(--color-clay)",
        duration: 0.3,
      });
    };

    const handleMouseLeaveInteractive = () => {
      gsap.to(cursor, {
        scale: 1,
        backgroundColor: "transparent",
        borderColor: "var(--color-ink)",
        duration: 0.3,
      });
    };

    window.addEventListener("mousemove", handleMouseMove);

    const updateListeners = () => {
      const interactiveElements = document.querySelectorAll(
        'a, button, select, [role="button"], input, textarea, [data-cursor="pointer"]'
      );
      
      interactiveElements.forEach((el) => {
        el.removeEventListener("mouseenter", handleMouseEnterInteractive);
        el.removeEventListener("mouseleave", handleMouseLeaveInteractive);
        el.addEventListener("mouseenter", handleMouseEnterInteractive);
        el.addEventListener("mouseleave", handleMouseLeaveInteractive);
      });
    };

    updateListeners();

    // Observe changes to the DOM to attach events to new elements dynamically
    const observer = new MutationObserver(updateListeners);
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      document.documentElement.classList.remove("custom-cursor-active");
      window.removeEventListener("mousemove", handleMouseMove);
      observer.disconnect();
      
      const interactiveElements = document.querySelectorAll(
        'a, button, select, [role="button"], input, textarea, [data-cursor="pointer"]'
      );
      interactiveElements.forEach((el) => {
        el.removeEventListener("mouseenter", handleMouseEnterInteractive);
        el.removeEventListener("mouseleave", handleMouseLeaveInteractive);
      });
    };
  }, [isVisible]);

  return (
    <div
      ref={cursorRef}
      className={`fixed top-0 left-0 w-5 h-5 rounded-full border border-ink pointer-events-none z-[9999] transition-opacity duration-300 ${
        isVisible ? "opacity-100" : "opacity-0"
      }`}
    />
  );
}
