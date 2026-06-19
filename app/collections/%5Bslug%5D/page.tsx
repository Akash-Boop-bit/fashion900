"use client";

import { use, useState, useMemo, useRef } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import productsData from "@/data/products.json";
import collectionsData from "@/data/collections.json";
import ProductCard from "@/components/product/ProductCard";
import { useGSAP } from "@gsap/react";
import gsap from "@/lib/gsap";

interface CollectionPageProps {
  params: Promise<{ slug: string }>;
}

export default function SingleCollectionPage({ params }: CollectionPageProps) {
  const { slug } = use(params);
  const gridRef = useRef<HTMLDivElement>(null);

  // Find the collection info
  const collection = collectionsData.find((c) => c.slug === slug);

  // States for filters and sorting
  const [selectedSize, setSelectedSize] = useState("All Sizes");
  const [selectedColor, setSelectedColor] = useState("All Colors");
  const [sortBy, setSortBy] = useState("newest");

  // Get all products in this collection
  const rawProducts = useMemo(() => {
    return productsData.filter((product) => product.collection === slug);
  }, [slug]);

  // Extract all available colors and sizes in this collection for filters
  const filterOptions = useMemo(() => {
    const sizes = new Set<string>();
    const colors = new Set<string>();

    rawProducts.forEach((product) => {
      product.sizes.forEach((s) => sizes.add(s));
      product.colors.forEach((c) => colors.add(c.name));
    });

    return {
      sizes: ["All Sizes", ...Array.from(sizes)],
      colors: ["All Colors", ...Array.from(colors)],
    };
  }, [rawProducts]);

  // Apply filters and sorting
  const filteredProducts = useMemo(() => {
    let result = [...rawProducts];

    // Filter by size
    if (selectedSize !== "All Sizes") {
      result = result.filter((product) => product.sizes.includes(selectedSize));
    }

    // Filter by color
    if (selectedColor !== "All Colors") {
      result = result.filter((product) =>
        product.colors.some((color) => color.name === selectedColor)
      );
    }

    // Sort products
    if (sortBy === "price-low") {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-high") {
      result.sort((a, b) => b.price - a.price);
    } else {
      // Default / Newest: puts isNew items first, then by id descending
      result.sort((a, b) => {
        if (a.isNew && !b.isNew) return -1;
        if (!a.isNew && b.isNew) return 1;
        return b.id.localeCompare(a.id);
      });
    }

    return result;
  }, [rawProducts, selectedSize, selectedColor, sortBy]);

  // GSAP animation for product cards entrance
  useGSAP(
    () => {
      const cards = gridRef.current?.querySelectorAll(".product-card-wrap");
      if (cards && cards.length > 0) {
        gsap.fromTo(
          cards,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.08,
            ease: "power2.out",
            overwrite: "auto",
          }
        );
      }
    },
    [filteredProducts] // Re-run animation when products filter or sort changes
  );

  if (!collection) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-cream gap-4">
        <h1 className="font-display font-light text-2xl">Collection Not Found</h1>
        <Link href="/collections" className="text-xs uppercase tracking-widest2 font-body font-semibold text-clay underline">
          Back to Collections
        </Link>
      </div>
    );
  }

  return (
    <div className="py-16 bg-cream min-h-screen">
      <div className="max-w-[1600px] mx-auto px-6 md:px-12">
        {/* Breadcrumb and Back */}
        <div className="mb-8">
          <Link
            href="/collections"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-widest2 font-body text-charcoal hover:text-ink transition-colors group"
          >
            <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform" />
            Back to Collections
          </Link>
        </div>

        {/* Collection Header */}
        <div className="mb-16">
          <h1 className="font-display font-light text-4xl md:text-5xl text-ink uppercase tracking-wide">
            {collection.name}
          </h1>
          <p className="font-body text-charcoal text-xs md:text-sm mt-4 max-w-xl leading-relaxed">
            {collection.description}
          </p>
          <p className="text-[10px] text-charcoal/50 uppercase tracking-widest2 font-body mt-4">
            Items ({filteredProducts.length})
          </p>
        </div>

        {/* Sorting & Filter Sticky Bar */}
        <div className="sticky top-[68px] md:top-[76px] z-30 bg-cream py-4 border-y border-line/40 flex flex-wrap gap-4 justify-between items-center mb-12">
          {/* Filters */}
          <div className="flex flex-wrap gap-4">
            {/* Size Filter */}
            <div className="flex items-center gap-2">
              <label htmlFor="size-select" className="text-[10px] uppercase tracking-widest2 font-body text-charcoal/60">
                Size
              </label>
              <select
                id="size-select"
                value={selectedSize}
                onChange={(e) => setSelectedSize(e.target.value)}
                className="bg-transparent border-b border-line py-1 text-xs font-body font-medium text-ink focus:outline-none focus:border-ink cursor-pointer"
              >
                {filterOptions.sizes.map((size) => (
                  <option key={size} value={size} className="bg-cream text-ink">
                    {size}
                  </option>
                ))}
              </select>
            </div>

            {/* Color Filter */}
            <div className="flex items-center gap-2 ml-4">
              <label htmlFor="color-select" className="text-[10px] uppercase tracking-widest2 font-body text-charcoal/60">
                Color
              </label>
              <select
                id="color-select"
                value={selectedColor}
                onChange={(e) => setSelectedColor(e.target.value)}
                className="bg-transparent border-b border-line py-1 text-xs font-body font-medium text-ink focus:outline-none focus:border-ink cursor-pointer"
              >
                {filterOptions.colors.map((color) => (
                  <option key={color} value={color} className="bg-cream text-ink">
                    {color}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Sorting */}
          <div className="flex items-center gap-2">
            <label htmlFor="sort-select" className="text-[10px] uppercase tracking-widest2 font-body text-charcoal/60">
              Sort By
            </label>
            <select
              id="sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-transparent border-b border-line py-1 text-xs font-body font-medium text-ink focus:outline-none focus:border-ink cursor-pointer"
            >
              <option value="newest" className="bg-cream text-ink">
                Featured / Newest
              </option>
              <option value="price-low" className="bg-cream text-ink">
                Price: Low to High
              </option>
              <option value="price-high" className="bg-cream text-ink">
                Price: High to Low
              </option>
            </select>
          </div>
        </div>

        {/* Product Cards Grid */}
        {filteredProducts.length === 0 ? (
          <div className="py-24 text-center text-sm font-body text-charcoal/60">
            No items match your filter criteria.
          </div>
        ) : (
          <div
            ref={gridRef}
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-12"
          >
            {filteredProducts.map((product) => (
              <div key={product.id} className="product-card-wrap opacity-0">
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
