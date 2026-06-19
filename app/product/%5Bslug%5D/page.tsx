"use client";

import { use, useState, useMemo } from "react";
import Link from "next/link";
import { ArrowLeft, Plus, Check } from "lucide-react";
import productsData from "@/data/products.json";
import collectionsData from "@/data/collections.json";
import ProductGallery from "@/components/product/ProductGallery";
import ColorSwatches from "@/components/product/ColorSwatches";
import SizeSelector from "@/components/product/SizeSelector";
import Accordion, { AccordionItem } from "@/components/product/Accordion";
import ProductCard from "@/components/product/ProductCard";
import Button from "@/components/ui/Button";
import { useCartStore } from "@/store/cartStore";
import { formatPrice } from "@/lib/utils";
import useEmblaCarousel from "embla-carousel-react";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export default function ProductDetailPage({ params }: ProductPageProps) {
  const { slug } = use(params);
  const addItem = useCartStore((state) => state.addItem);

  // Find current product
  const product = useMemo(() => {
    return productsData.find((p) => p.slug === slug);
  }, [slug]);

  // States for options selection
  const [selectedColor, setSelectedColor] = useState(() => {
    return product ? product.colors[0] : { name: "", hex: "" };
  });
  const [selectedSize, setSelectedSize] = useState("");
  const [isAdded, setIsAdded] = useState(false);

  // Dynamic values reset when product changes
  useMemo(() => {
    if (product) {
      setSelectedColor(product.colors[0]);
      // Default to first available size
      const availableSizes = product.sizes.filter(
        (size) => !product.outOfStockSizes.includes(size)
      );
      setSelectedSize(availableSizes[0] || product.sizes[0] || "");
    }
  }, [product]);

  // Related products (Complete the Look - same collection, max 4, exclude current)
  const relatedProducts = useMemo(() => {
    if (!product) return [];
    return productsData
      .filter((p) => p.collection === product.collection && p.id !== product.id)
      .slice(0, 4);
  }, [product]);

  // Carousel products (You May Also Like - random from other collections, max 6)
  const carouselProducts = useMemo(() => {
    if (!product) return [];
    return productsData
      .filter((p) => p.collection !== product.collection)
      .slice(0, 8);
  }, [product]);

  // Embla Carousel for You May Also Like
  const [emblaRef] = useEmblaCarousel({
    align: "start",
    containScroll: "trimSnaps",
    dragFree: true,
  });

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-cream gap-4">
        <h1 className="font-display font-light text-2xl">Product Not Found</h1>
        <Link href="/collections" className="text-xs uppercase tracking-widest2 font-body font-semibold text-clay underline">
          Continue Shopping
        </Link>
      </div>
    );
  }

  const collectionInfo = collectionsData.find((c) => c.slug === product.collection);

  const handleAddToBag = () => {
    if (!selectedSize) return;

    addItem({
      id: product.id,
      slug: product.slug,
      name: product.name,
      image: product.images[0],
      price: product.price,
      color: selectedColor,
      size: selectedSize,
    });

    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  return (
    <div className="py-12 bg-cream min-h-screen">
      <div className="max-w-[1600px] mx-auto px-6 md:px-12">
        {/* Breadcrumb */}
        <div className="mb-8 flex justify-between items-center text-xs tracking-wider font-body text-charcoal">
          <div className="flex items-center gap-2">
            <Link href="/" className="hover:text-ink transition-colors">
              Home
            </Link>
            <span>/</span>
            {collectionInfo && (
              <>
                <Link href={`/collections/${collectionInfo.slug}`} className="hover:text-ink transition-colors">
                  {collectionInfo.name}
                </Link>
                <span>/</span>
              </>
            )}
            <span className="text-ink font-medium truncate max-w-[150px] sm:max-w-none">{product.name}</span>
          </div>
          
          <Link
            href={collectionInfo ? `/collections/${collectionInfo.slug}` : "/collections"}
            className="flex items-center gap-2 text-[10px] uppercase tracking-widest2 hover:text-ink transition-colors group"
          >
            <ArrowLeft className="w-3 h-3 group-hover:-translate-x-0.5 transition-transform" />
            Back
          </Link>
        </div>

        {/* Main PDP Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start pb-24 border-b border-line/40">
          {/* Left Column: Image Gallery */}
          <div className="lg:col-span-7">
            <ProductGallery images={product.images} name={product.name} />
          </div>

          {/* Right Column: Sticky Product Details */}
          <div className="lg:col-span-5 lg:sticky lg:top-[120px] flex flex-col gap-8">
            <div>
              {product.isNew && (
                <span className="text-[9px] uppercase tracking-widest2 font-body font-semibold text-clay bg-bone px-2 py-0.5 border border-line">
                  New Arrival
                </span>
              )}
              <h1 className="font-display font-light text-3xl md:text-4xl text-ink uppercase mt-3">
                {product.name}
              </h1>
              <p className="font-body text-base md:text-lg font-semibold text-ink mt-4">
                {formatPrice(product.price, product.currency)}
              </p>
            </div>

            {/* Selection Options */}
            <div className="flex flex-col gap-6 pt-6 border-t border-line/40">
              <ColorSwatches
                colors={product.colors}
                selectedColor={selectedColor}
                onChange={setSelectedColor}
              />

              <SizeSelector
                sizes={product.sizes}
                outOfStockSizes={product.outOfStockSizes}
                selectedSize={selectedSize}
                onChange={setSelectedSize}
              />
            </div>

            {/* Add to Bag CTA */}
            <div className="pt-2">
              <Button
                onClick={handleAddToBag}
                disabled={!selectedSize}
                className="w-full py-5 text-xs font-semibold flex items-center justify-center gap-2 transition-all duration-300"
              >
                {isAdded ? (
                  <>
                    <Check className="w-4 h-4" /> Added to Bag
                  </>
                ) : (
                  "Add to Bag"
                )}
              </Button>
            </div>

            {/* Accordion list */}
            <Accordion>
              <AccordionItem title="Description">
                <p className="leading-relaxed">{product.description}</p>
              </AccordionItem>
              <AccordionItem title="Fabric & Care">
                <p className="leading-relaxed">{product.fabric}</p>
                <ul className="list-disc pl-4 mt-3 flex flex-col gap-1.5">
                  <li>Dry clean only unless noted.</li>
                  <li>Handle structured collars with care.</li>
                  <li>Store in breathable cotton bags.</li>
                </ul>
              </AccordionItem>
              <AccordionItem title="Shipping & Returns">
                <p className="leading-relaxed">
                  Complimentary standard shipping on orders over $200. Express delivery option is available at checkout.
                </p>
                <p className="mt-3 leading-relaxed">
                  Returns must be requested within 14 days of delivery. Items must be in original packaging with brand tags attached.
                </p>
              </AccordionItem>
            </Accordion>
          </div>
        </div>

        {/* Complete the Look Section */}
        {relatedProducts.length > 0 && (
          <div className="py-24 border-b border-line/40">
            <div className="mb-12">
              <span className="text-[10px] uppercase tracking-widest2 font-body font-medium text-clay">
                Styling Study
              </span>
              <h2 className="font-display font-light text-3xl text-ink mt-3 uppercase tracking-wide">
                Complete the Look
              </h2>
            </div>
            
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}

        {/* You May Also Like Carousel */}
        {carouselProducts.length > 0 && (
          <div className="py-24">
            <div className="mb-12">
              <span className="text-[10px] uppercase tracking-widest2 font-body font-medium text-clay">
                Suggestions
              </span>
              <h2 className="font-display font-light text-3xl text-ink mt-3 uppercase tracking-wide">
                You May Also Like
              </h2>
            </div>

            <div className="overflow-hidden" ref={emblaRef}>
              <div className="flex -ml-6 select-none">
                {carouselProducts.map((p) => (
                  <div
                    key={p.id}
                    className="flex-[0_0_80%] sm:flex-[0_0_45%] lg:flex-[0_0_25%] pl-6 min-w-0"
                  >
                    <ProductCard product={p} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
