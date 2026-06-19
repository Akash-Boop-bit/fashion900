"use client";

import Image from "next/image";
import Link from "next/link";
import { formatPrice } from "@/lib/utils";
import { CartItem, useCartStore } from "@/store/cartStore";
import { Plus, Minus, Trash2 } from "lucide-react";

interface CartLineItemProps {
  item: CartItem;
}

export default function CartLineItem({ item }: CartLineItemProps) {
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const removeItem = useCartStore((state) => state.removeItem);

  return (
    <div className="flex gap-4 py-6 border-b border-line/40 items-start">
      {/* Item Image */}
      <div className="relative w-20 aspect-[3/4] bg-bone flex-shrink-0 border border-line/20">
        <Image
          src={item.image}
          alt={item.name}
          fill
          sizes="80px"
          className="object-cover object-center"
        />
      </div>

      {/* Item details */}
      <div className="flex-grow flex flex-col justify-between self-stretch">
        <div className="flex justify-between items-start">
          <div>
            <Link
              href={`/product/${item.slug}`}
              className="text-xs uppercase tracking-wider font-body font-semibold text-ink hover:text-clay transition-colors"
            >
              {item.name}
            </Link>
            <p className="text-[10px] uppercase tracking-widest2 font-body text-charcoal/70 mt-1">
              Size: {item.size} / Color: {item.color.name}
            </p>
          </div>
          <button
            onClick={() => removeItem(item.id, item.color.name, item.size)}
            className="text-charcoal/50 hover:text-sale p-1 focus:outline-none transition-colors"
            aria-label="Remove item"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Quantity Stepper & Price */}
        <div className="flex justify-between items-center mt-2">
          <div className="flex items-center border border-line bg-cream">
            <button
              onClick={() => updateQuantity(item.id, item.color.name, item.size, item.quantity - 1)}
              className="px-2 py-1 hover:bg-bone transition-colors focus:outline-none"
              aria-label="Decrease quantity"
            >
              <Minus className="w-3 h-3 text-ink" />
            </button>
            <span className="px-3 text-xs font-body font-medium select-none text-ink">
              {item.quantity}
            </span>
            <button
              onClick={() => updateQuantity(item.id, item.color.name, item.size, item.quantity + 1)}
              className="px-2 py-1 hover:bg-bone transition-colors focus:outline-none"
              aria-label="Increase quantity"
            >
              <Plus className="w-3 h-3 text-ink" />
            </button>
          </div>
          
          <span className="text-xs font-body font-semibold text-ink">
            {formatPrice(item.price * item.quantity)}
          </span>
        </div>
      </div>
    </div>
  );
}
