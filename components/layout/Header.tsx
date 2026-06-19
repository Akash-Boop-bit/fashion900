"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { Search, ShoppingBag, Menu, X } from "lucide-react";
import { useCartStore } from "@/store/cartStore";
import MobileNav from "./MobileNav";

interface HeaderProps {
  onSearchClick: () => void;
}

export default function Header({ onSearchClick }: HeaderProps) {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isHydrated, setIsHydrated] = useState(false);

  const toggleCart = useCartStore((state) => state.toggleCart);
  const itemsCount = useCartStore((state) => state.getCartItemsCount());

  // Avoid hydration mismatch for the cart item count
  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const isOverlayPage = pathname === "/" || pathname === "/lookbook";

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    if (isOverlayPage) {
      window.addEventListener("scroll", handleScroll);
      // Run once on mount in case page is already scrolled
      handleScroll();
    } else {
      setIsScrolled(true);
    }

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [isOverlayPage]);

  // If overlay page and not scrolled, header is transparent with white text
  // Otherwise, header is cream background with ink (black) text
  const isTransparent = isOverlayPage && !isScrolled;

  return (
    <>
      <header
        className={`sticky top-0 left-0 w-full z-40 transition-all duration-500 ease-out border-b ${
          isTransparent
            ? "bg-transparent text-cream border-transparent py-6"
            : "bg-cream/90 backdrop-blur-md text-ink border-line/30 py-4"
        }`}
      >
        <div className="max-w-[1600px] mx-auto px-6 md:px-12 flex justify-between items-center">
          {/* Left Navigation (Desktop) */}
          <nav className="hidden md:flex items-center gap-8 text-[11px] uppercase tracking-widest2 font-body font-medium">
            <Link href="/collections" className="underline-hover">
              Collections
            </Link>
            <Link href="/lookbook" className="underline-hover">
              Lookbook
            </Link>
            <Link href="/about" className="underline-hover">
              About
            </Link>
          </nav>

          {/* Hamburger Menu (Mobile) */}
          <button
            onClick={() => setIsMobileMenuOpen(true)}
            className="md:hidden p-1 -ml-1 focus:outline-none"
            aria-label="Open menu"
          >
            <Menu className="w-5 h-5" />
          </button>

          {/* Logo */}
          <div className="absolute left-1/2 -translate-x-1/2">
            <Link
              href="/"
              className="font-display font-light text-2xl md:text-3xl tracking-widest uppercase transition-colors duration-300"
            >
              LUMIÈRE
            </Link>
          </div>

          {/* Right Navigation */}
          <div className="flex items-center gap-4 md:gap-6">
            <button
              onClick={onSearchClick}
              className="p-1 hover:text-clay transition-colors duration-300 focus:outline-none"
              aria-label="Search products"
            >
              <Search className="w-4 h-4 md:w-[18px] md:h-[18px]" />
            </button>
            <button
              onClick={toggleCart}
              className="p-1 hover:text-clay transition-colors duration-300 relative focus:outline-none"
              aria-label="Open shopping bag"
            >
              <ShoppingBag className="w-4 h-4 md:w-[18px] md:h-[18px]" />
              {isHydrated && itemsCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-clay text-cream text-[9px] w-4 h-4 rounded-full flex items-center justify-center font-body font-bold animate-pulse">
                  {itemsCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <MobileNav isOpen={isMobileMenuOpen} onClose={() => setIsMobileMenuOpen(false)} />
    </>
  );
}
