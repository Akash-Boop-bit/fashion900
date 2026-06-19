"use client";

interface SizeSelectorProps {
  sizes: string[];
  outOfStockSizes: string[];
  selectedSize: string;
  onChange: (size: string) => void;
}

export default function SizeSelector({
  sizes,
  outOfStockSizes,
  selectedSize,
  onChange,
}: SizeSelectorProps) {
  return (
    <div className="flex flex-col gap-2">
      <span className="text-[10px] uppercase tracking-widest2 font-body text-charcoal/60">
        Size
      </span>
      <div className="flex flex-wrap gap-2 mt-1">
        {sizes.map((size) => {
          const isOutOfStock = outOfStockSizes.includes(size);
          const isActive = selectedSize === size;
          return (
            <button
              key={size}
              disabled={isOutOfStock}
              onClick={() => onChange(size)}
              className={`px-4 py-2 text-xs font-body font-medium transition-all focus:outline-none border ${
                isActive
                  ? "bg-ink text-cream border-ink"
                  : isOutOfStock
                  ? "text-charcoal/30 border-line/40 line-through cursor-not-allowed"
                  : "bg-transparent text-ink border-line hover:border-ink"
              }`}
            >
              {size}
            </button>
          );
        })}
      </div>
    </div>
  );
}
