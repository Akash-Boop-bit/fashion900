"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { formatPrice } from "@/lib/utils";
import { useCartStore } from "@/store/cartStore";
import { ShoppingBag } from "lucide-react";

export interface ProductCardProps {
  product: {
    id: string;
    slug: string;
    name: string;
    collection: string;
    price: number;
    currency: string;
    colors: { name: string; hex: string }[];
    sizes: string[];
    outOfStockSizes: string[];
    images: string[];
    isNew?: boolean;
    isSale?: boolean;
  };
}

export default function ProductCard({ product }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const addItem = useCartStore((state) => state.addItem);

  const primaryImage = product.images[0];
  const hoverImage = product.images[1] || product.images[0];

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    // Default to first available color and size
    const availableSizes = product.sizes.filter(
      (size) => !product.outOfStockSizes.includes(size)
    );
    const selectedSize = availableSizes[0] || product.sizes[0];
    const selectedColor = product.colors[0];

    addItem({
      id: product.id,
      slug: product.slug,
      name: product.name,
      image: primaryImage,
      price: product.price,
      color: selectedColor,
      size: selectedSize,
    });
  };

  return (
    <Link
      href={`/product/${product.slug}`}
      className="group block relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image Wrapper */}
      <div className="relative aspect-[3/4] overflow-hidden bg-bone border border-line/20">
        <Image
          src={primaryImage}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className={`object-cover object-center transition-all duration-700 ease-out ${
            isHovered ? "scale-105 opacity-0" : "scale-100 opacity-100"
          }`}
          priority={product.isNew}
        />
        <Image
          src={hoverImage}
          alt={`${product.name} alternate view`}
          fill
          sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className={`object-cover object-center transition-all duration-700 ease-out absolute inset-0 ${
            isHovered ? "scale-105 opacity-100" : "scale-100 opacity-0"
          }`}
        />

        {/* Badges */}
        <div className="absolute top-4 left-4 flex flex-col gap-1 z-10">
          {product.isNew && (
            <span className="text-[10px] uppercase tracking-widest2 font-body bg-cream text-ink px-2.5 py-1 font-medium border border-line">
              New
            </span>
          )}
          {product.isSale && (
            <span className="text-[10px] uppercase tracking-widest2 font-body bg-sale text-cream px-2.5 py-1 font-medium">
              Sale
            </span>
          )}
        </div>

        {/* Quick Add Button */}
        <div className="absolute bottom-0 inset-x-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out z-10 hidden md:block">
          <button
            onClick={handleQuickAdd}
            className="w-full bg-ink text-cream hover:bg-charcoal text-[11px] uppercase tracking-widest2 py-3 transition-colors duration-300 flex items-center justify-center gap-2"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            Quick Add
          </button>
        </div>
      </div>

      {/* Product Details */}
      <div className="mt-4 flex justify-between items-start">
        <div>
          <h3 className="text-sm font-body font-medium text-ink group-hover:text-clay transition-colors duration-300">
            {product.name}
          </h3>
          <p className="text-[11px] font-body text-charcoal/70 uppercase tracking-wider mt-0.5">
            {product.collection.replace("-", " ")}
          </p>
        </div>
        <p className="text-sm font-body font-medium text-ink">
          {formatPrice(product.price, product.currency)}
        </p>
      </div>

      {/* Mobile Add to Bag Indicator */}
      <button
        onClick={handleQuickAdd}
        className="absolute right-2 bottom-[40px] md:hidden bg-ink/90 text-cream p-2.5 rounded-full shadow-md z-10"
        aria-label="Add to bag"
      >
        <ShoppingBag className="w-3.5 h-3.5" />
      </button>
    </Link>
  );
}
