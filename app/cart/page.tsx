"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useCartStore } from "@/store/cartStore";
import { formatPrice } from "@/lib/utils";
import Button from "@/components/ui/Button";
import { Minus, Plus, Trash2, ShoppingBag, ArrowLeft } from "lucide-react";

export default function CartPage() {
  const items = useCartStore((state) => state.items);
  const getSubtotal = useCartStore((state) => state.getCartSubtotal);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const removeItem = useCartStore((state) => state.removeItem);

  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  if (!isHydrated) {
    return (
      <div className="py-24 md:py-36 bg-cream min-h-[60vh] flex items-center justify-center">
        <div className="text-center font-body text-xs uppercase tracking-widest2 text-charcoal">
          Loading bag...
        </div>
      </div>
    );
  }

  const subtotal = getSubtotal();
  const tax = subtotal * 0.08; // 8% dummy tax
  const shippingThreshold = 200;
  const shipping = subtotal >= shippingThreshold ? 0 : 15; // Free shipping over $200, otherwise $15
  const total = subtotal + tax + shipping;

  return (
    <div className="py-16 md:py-24 bg-cream min-h-screen">
      <div className="max-w-[1600px] mx-auto px-6 md:px-12">
        
        {/* Back Link */}
        <div className="mb-10">
          <Link
            href="/collections"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-widest2 font-body text-charcoal hover:text-ink transition-colors group"
          >
            <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform" />
            Continue Shopping
          </Link>
        </div>

        <h1 className="font-display font-light text-4xl md:text-5xl text-ink uppercase tracking-wide mb-12">
          Your Shopping Bag
        </h1>

        {items.length === 0 ? (
          <div className="py-20 flex flex-col items-center justify-center text-center gap-6 border-t border-line/40">
            <ShoppingBag className="w-12 h-12 text-charcoal/30 stroke-[1]" />
            <p className="text-sm font-body text-charcoal uppercase tracking-widest2">
              Your bag is currently empty.
            </p>
            <Link href="/collections" className="mt-2">
              <Button variant="primary">
                Explore the Collections
              </Button>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Left Column: Cart items table */}
            <div className="lg:col-span-8 flex flex-col border-t border-line/40">
              {items.map((item) => (
                <div
                  key={`${item.id}-${item.color.name}-${item.size}`}
                  className="flex flex-col sm:flex-row gap-6 py-8 border-b border-line/40 items-start sm:items-center justify-between"
                >
                  <div className="flex gap-4 items-center">
                    {/* Image */}
                    <div className="relative w-24 aspect-[3/4] bg-bone flex-shrink-0 border border-line/20">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        sizes="96px"
                        className="object-cover object-center"
                      />
                    </div>
                    {/* Item Details */}
                    <div>
                      <Link
                        href={`/product/${item.slug}`}
                        className="font-display font-light text-lg text-ink hover:text-clay transition-colors uppercase tracking-wide"
                      >
                        {item.name}
                      </Link>
                      <p className="text-[10px] uppercase tracking-widest2 font-body text-charcoal/70 mt-1">
                        Size: {item.size} / Color: {item.color.name}
                      </p>
                      <p className="text-xs font-body font-medium text-ink mt-2">
                        Unit Price: {formatPrice(item.price)}
                      </p>
                    </div>
                  </div>

                  {/* Right side options: Stepper and price */}
                  <div className="flex w-full sm:w-auto justify-between sm:justify-start items-center gap-8 self-end sm:self-auto">
                    {/* Quantity Stepper */}
                    <div className="flex items-center border border-line bg-cream">
                      <button
                        onClick={() => updateQuantity(item.id, item.color.name, item.size, item.quantity - 1)}
                        className="px-3 py-1.5 hover:bg-bone transition-colors focus:outline-none"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="w-3.5 h-3.5 text-ink" />
                      </button>
                      <span className="px-4 text-xs font-body font-medium text-ink">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.id, item.color.name, item.size, item.quantity + 1)}
                        className="px-3 py-1.5 hover:bg-bone transition-colors focus:outline-none"
                        aria-label="Increase quantity"
                      >
                        <Plus className="w-3.5 h-3.5 text-ink" />
                      </button>
                    </div>

                    {/* Total Price & Delete */}
                    <div className="flex items-center gap-6">
                      <span className="text-sm font-body font-semibold text-ink min-w-[70px] text-right">
                        {formatPrice(item.price * item.quantity)}
                      </span>
                      
                      <button
                        onClick={() => removeItem(item.id, item.color.name, item.size)}
                        className="text-charcoal/40 hover:text-sale p-2 focus:outline-none transition-colors border border-transparent hover:border-line/40"
                        aria-label="Remove item"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Right Column: Order Summary (Sticky) */}
            <div className="lg:col-span-4 lg:sticky lg:top-[120px] bg-bone p-8 border border-line/30 flex flex-col gap-6">
              <h2 className="text-xs uppercase tracking-widest2 font-body font-bold text-ink pb-4 border-b border-line/40">
                Order Summary
              </h2>

              <div className="flex flex-col gap-4 text-xs tracking-wider uppercase font-body text-charcoal">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-semibold text-ink">{formatPrice(subtotal)}</span>
                </div>
                
                <div className="flex justify-between">
                  <span>Estimated Shipping</span>
                  <span className="font-semibold text-ink">
                    {shipping === 0 ? "Complimentary" : formatPrice(shipping)}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span>Estimated Tax</span>
                  <span className="font-semibold text-ink">{formatPrice(tax)}</span>
                </div>
              </div>

              {shipping > 0 && (
                <p className="text-[10px] text-clay font-body tracking-wider uppercase bg-cream p-3 border border-line/30">
                  Spend {formatPrice(shippingThreshold - subtotal)} more to unlock complimentary shipping.
                </p>
              )}

              <div className="border-t border-line/40 pt-4 flex justify-between items-center text-sm font-body font-bold text-ink">
                <span className="uppercase tracking-widest2">Total</span>
                <span className="text-lg">{formatPrice(total)}</span>
              </div>

              <div className="mt-4 flex flex-col gap-3">
                <Link href="/checkout" className="w-full">
                  <Button className="w-full py-4 text-xs font-semibold">
                    Proceed to Checkout
                  </Button>
                </Link>
                <Link href="/collections" className="w-full text-center">
                  <Button variant="secondary" className="w-full py-4 text-xs font-semibold">
                    Continue Shopping
                  </Button>
                </Link>
              </div>
            </div>

          </div>
        )}

      </div>
    </div>
  );
}
