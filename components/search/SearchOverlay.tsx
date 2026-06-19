"use client";

import { useEffect, useRef, useState } from "react";
import { X, Search } from "lucide-react";
import productsData from "@/data/products.json";
import ProductCard from "../product/ProductCard";
import gsap from "@/lib/gsap";

interface SearchOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SearchOverlay({ isOpen, onClose }: SearchOverlayProps) {
  const [query, setQuery] = useState("");
  const overlayRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Filter products based on search term
  const filteredProducts = query.trim()
    ? productsData.filter(
        (product) =>
          product.name.toLowerCase().includes(query.toLowerCase()) ||
          product.collection.toLowerCase().includes(query.toLowerCase())
      )
    : [];

  useEffect(() => {
    const overlay = overlayRef.current;
    if (!overlay) return;

    if (isOpen) {
      document.body.style.overflow = "hidden";
      
      // GSAP animate overlay reveal
      gsap.to(overlay, {
        opacity: 1,
        pointerEvents: "auto",
        duration: 0.4,
        ease: "power2.out",
        onComplete: () => {
          inputRef.current?.focus();
        },
      });

      // Animate content block sliding down
      gsap.fromTo(
        contentRef.current,
        { y: -50, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, ease: "power3.out" }
      );
    } else {
      document.body.style.overflow = "";
      
      // GSAP animate hide
      gsap.to(overlay, {
        opacity: 0,
        pointerEvents: "none",
        duration: 0.4,
        ease: "power2.inOut",
      });
      
      // Reset search term when closed
      setQuery("");
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // Handle escape key to close
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 bg-cream/95 backdrop-blur-md z-50 opacity-0 pointer-events-none transition-opacity duration-300 overflow-y-auto"
    >
      <div className="max-w-[1600px] mx-auto px-6 md:px-12 py-8 flex flex-col min-h-screen">
        {/* Header with Close */}
        <div className="flex justify-between items-center pb-6 border-b border-line/40">
          <span className="font-display font-light text-2xl tracking-widest uppercase text-ink">
            Search
          </span>
          <button
            onClick={onClose}
            className="p-2 -mr-2 text-ink hover:text-clay transition-colors focus:outline-none"
            aria-label="Close search"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Input Block */}
        <div ref={contentRef} className="my-12 max-w-4xl mx-auto w-full relative">
          <div className="relative flex items-center border-b border-line py-4">
            <Search className="absolute left-0 w-6 h-6 text-charcoal/50" />
            <input
              ref={inputRef}
              type="text"
              placeholder="Search by product name or collection..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full bg-transparent pl-10 pr-4 text-xl md:text-3xl font-display font-light text-ink placeholder:text-charcoal/40 focus:outline-none"
            />
          </div>
          
          <p className="text-[10px] text-charcoal/50 uppercase tracking-widest2 font-body mt-4">
            Press ESC to exit
          </p>
        </div>

        {/* Results grid */}
        <div className="flex-grow max-w-[1600px] mx-auto w-full pb-12">
          {query.trim() === "" ? (
            <div className="text-center py-20 text-charcoal/40 font-body text-sm tracking-wider">
              Type to search the collection.
            </div>
          ) : filteredProducts.length === 0 ? (
            <div className="text-center py-20 text-charcoal/60 font-body text-sm tracking-wider">
              No results found for "{query}".
            </div>
          ) : (
            <div>
              <div className="flex justify-between items-center mb-8 border-b border-line/20 pb-4">
                <span className="text-[10px] uppercase tracking-widest2 font-body text-charcoal">
                  Results ({filteredProducts.length})
                </span>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                {filteredProducts.map((product) => (
                  <div key={product.id} onClick={onClose}>
                    <ProductCard product={product} />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
