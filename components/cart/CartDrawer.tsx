"use client";

import { useEffect, useRef, useState } from "react";
import { X, ShoppingBag } from "lucide-react";
import { useCartStore } from "@/store/cartStore";
import { formatPrice } from "@/lib/utils";
import CartLineItem from "./CartLineItem";
import Button from "../ui/Button";
import Link from "next/link";
import gsap from "@/lib/gsap";

export default function CartDrawer() {
  const isOpen = useCartStore((state) => state.isOpen);
  const setIsOpen = useCartStore((state) => state.setIsOpen);
  const items = useCartStore((state) => state.items);
  const getSubtotal = useCartStore((state) => state.getCartSubtotal);

  const backdropRef = useRef<HTMLDivElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  useEffect(() => {
    const backdrop = backdropRef.current;
    const drawer = drawerRef.current;
    if (!backdrop || !drawer) return;

    if (isOpen) {
      document.body.style.overflow = "hidden";
      gsap.to(backdrop, { opacity: 1, pointerEvents: "auto", duration: 0.4 });
      gsap.to(drawer, { xPercent: 0, duration: 0.5, ease: "power3.out" });
    } else {
      document.body.style.overflow = "";
      gsap.to(backdrop, { opacity: 0, pointerEvents: "none", duration: 0.4 });
      gsap.to(drawer, { xPercent: 100, duration: 0.5, ease: "power3.inOut" });
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  if (!isHydrated) return null;

  const subtotal = getSubtotal();
  const itemCount = items.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="fixed inset-0 z-50 pointer-events-none">
      {/* Backdrop */}
      <div
        ref={backdropRef}
        onClick={() => setIsOpen(false)}
        className="absolute inset-0 bg-ink/40 opacity-0 pointer-events-none transition-opacity duration-300"
      />

      {/* Drawer Panel */}
      <div
        ref={drawerRef}
        style={{ transform: "translateX(100%)" }}
        className="absolute top-0 right-0 h-full w-full max-w-md bg-cream shadow-2xl flex flex-col justify-between p-6 pointer-events-auto border-l border-line/40 z-10"
      >
        {/* Header */}
        <div className="flex justify-between items-center pb-6 border-b border-line/50">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-4 h-4 text-ink" />
            <h2 className="text-xs uppercase tracking-widest2 font-body font-bold text-ink">
              Shopping Bag ({itemCount})
            </h2>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="p-1 text-ink hover:text-clay transition-colors focus:outline-none"
            aria-label="Close cart"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Items List */}
        <div className="flex-grow overflow-y-auto py-2 pr-1 select-none">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center gap-4 py-12">
              <ShoppingBag className="w-8 h-8 text-charcoal/30 stroke-[1.2]" />
              <p className="text-xs uppercase tracking-widest2 font-body text-charcoal">
                Your bag is empty.
              </p>
              <Button variant="secondary" className="mt-2" onClick={() => setIsOpen(false)}>
                Continue Shopping
              </Button>
            </div>
          ) : (
            items.map((item) => (
              <CartLineItem key={`${item.id}-${item.color.name}-${item.size}`} item={item} />
            ))
          )}
        </div>

        {/* Footer Summary */}
        {items.length > 0 && (
          <div className="pt-6 border-t border-line/50 bg-cream">
            <div className="flex justify-between items-center mb-6">
              <span className="text-xs uppercase tracking-widest2 font-body font-semibold text-charcoal">
                Subtotal
              </span>
              <span className="text-base font-body font-bold text-ink">
                {formatPrice(subtotal)}
              </span>
            </div>

            <p className="text-[10px] text-charcoal/70 uppercase tracking-widest2 font-body mb-6 text-center">
              Shipping & taxes calculated at checkout.
            </p>

            <div className="flex flex-col gap-3">
              <Link href="/checkout" onClick={() => setIsOpen(false)} className="w-full">
                <Button className="w-full py-4 text-xs font-semibold">
                  Proceed to Checkout
                </Button>
              </Link>
              <Link href="/cart" onClick={() => setIsOpen(false)} className="w-full">
                <Button variant="secondary" className="w-full py-4 text-xs font-semibold">
                  View Bag
                </Button>
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
