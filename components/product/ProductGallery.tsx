"use client";

import { useState } from "react";
import Image from "next/image";

interface ProductGalleryProps {
  images: string[];
  name: string;
}

export default function ProductGallery({ images, name }: ProductGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="flex flex-col gap-4">
      {/* Main Image */}
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-bone border border-line/20">
        <Image
          src={images[activeIndex]}
          alt={`${name} detail image ${activeIndex + 1}`}
          fill
          priority
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover object-center transition-all duration-500 ease-out"
        />
      </div>

      {/* Thumbnail Selector */}
      {images.length > 1 && (
        <div className="flex gap-4 overflow-x-auto pb-2 select-none">
          {images.map((image, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={index}
                onClick={() => setActiveIndex(index)}
                className={`relative w-20 aspect-[3/4] overflow-hidden bg-bone border focus:outline-none transition-all flex-shrink-0 ${
                  isActive ? "border-ink scale-95" : "border-line/45 hover:border-charcoal"
                }`}
                aria-label={`View image ${index + 1}`}
              >
                <Image
                  src={image}
                  alt={`${name} thumbnail ${index + 1}`}
                  fill
                  sizes="80px"
                  className="object-cover object-center"
                />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
