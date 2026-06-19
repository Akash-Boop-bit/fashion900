"use client";

import { useEffect, useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useCartStore } from "@/store/cartStore";
import { formatPrice } from "@/lib/utils";
import Button from "@/components/ui/Button";
import { ArrowLeft, CreditCard, ShieldAlert } from "lucide-react";

export default function CheckoutPage() {
  const router = useRouter();
  const items = useCartStore((state) => state.items);
  const getSubtotal = useCartStore((state) => state.getCartSubtotal);
  const clearCart = useCartStore((state) => state.clearCart);

  const [isHydrated, setIsHydrated] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    firstName: "",
    lastName: "",
    address: "",
    city: "",
    postalCode: "",
    country: "United States",
    cardName: "",
    cardNumber: "",
    cardExpiry: "",
    cardCvv: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const subtotal = getSubtotal();
  const tax = subtotal * 0.08;
  const shipping = subtotal >= 200 ? 0 : 15;
  const total = subtotal + tax + shipping;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;

    setIsSubmitting(true);

    // Simulate payment processing delay
    setTimeout(() => {
      // Generate fake order number
      const orderNumber = "LUM-" + Math.floor(100000 + Math.random() * 900000);
      
      // Clear Cart state
      clearCart();
      setIsSubmitting(false);

      // Redirect to confirmation screen
      router.push(`/checkout/confirmation?order=${orderNumber}`);
    }, 1500);
  };

  if (!isHydrated) {
    return (
      <div className="py-24 md:py-36 bg-cream min-h-[60vh] flex items-center justify-center">
        <div className="text-center font-body text-xs uppercase tracking-widest2 text-charcoal">
          Loading checkout...
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-cream gap-4">
        <h1 className="font-display font-light text-2xl">Your Bag is Empty</h1>
        <Link href="/collections" className="text-xs uppercase tracking-widest2 font-body font-semibold text-clay underline">
          Back to Collections
        </Link>
      </div>
    );
  }

  return (
    <div className="py-16 md:py-24 bg-cream min-h-screen border-t border-line/30">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        {/* Back Link */}
        <div className="mb-10">
          <Link
            href="/cart"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-widest2 font-body text-charcoal hover:text-ink transition-colors group"
          >
            <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform" />
            Back to Bag
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Checkout Forms */}
          <div className="lg:col-span-7">
            <form onSubmit={handleSubmit} className="flex flex-col gap-10">
              
              {/* Shipping Address */}
              <div>
                <h2 className="text-xs uppercase tracking-widest2 font-body font-bold text-ink pb-3 border-b border-line mb-6">
                  01 — Shipping Information
                </h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="col-span-1 md:col-span-2">
                    <label htmlFor="email" className="block text-[9px] uppercase tracking-widest2 font-body text-charcoal/60 mb-2">
                      Email Address
                    </label>
                    <input
                      required
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full bg-transparent border border-line py-3 px-4 text-xs font-body text-ink focus:outline-none focus:border-ink"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="firstName" className="block text-[9px] uppercase tracking-widest2 font-body text-charcoal/60 mb-2">
                      First Name
                    </label>
                    <input
                      required
                      type="text"
                      id="firstName"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleInputChange}
                      className="w-full bg-transparent border border-line py-3 px-4 text-xs font-body text-ink focus:outline-none focus:border-ink"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="lastName" className="block text-[9px] uppercase tracking-widest2 font-body text-charcoal/60 mb-2">
                      Last Name
                    </label>
                    <input
                      required
                      type="text"
                      id="lastName"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleInputChange}
                      className="w-full bg-transparent border border-line py-3 px-4 text-xs font-body text-ink focus:outline-none focus:border-ink"
                    />
                  </div>

                  <div className="col-span-1 md:col-span-2">
                    <label htmlFor="address" className="block text-[9px] uppercase tracking-widest2 font-body text-charcoal/60 mb-2">
                      Address
                    </label>
                    <input
                      required
                      type="text"
                      id="address"
                      name="address"
                      value={formData.address}
                      onChange={handleInputChange}
                      className="w-full bg-transparent border border-line py-3 px-4 text-xs font-body text-ink focus:outline-none focus:border-ink"
                    />
                  </div>

                  <div>
                    <label htmlFor="city" className="block text-[9px] uppercase tracking-widest2 font-body text-charcoal/60 mb-2">
                      City
                    </label>
                    <input
                      required
                      type="text"
                      id="city"
                      name="city"
                      value={formData.city}
                      onChange={handleInputChange}
                      className="w-full bg-transparent border border-line py-3 px-4 text-xs font-body text-ink focus:outline-none focus:border-ink"
                    />
                  </div>

                  <div>
                    <label htmlFor="postalCode" className="block text-[9px] uppercase tracking-widest2 font-body text-charcoal/60 mb-2">
                      Postal Code
                    </label>
                    <input
                      required
                      type="text"
                      id="postalCode"
                      name="postalCode"
                      value={formData.postalCode}
                      onChange={handleInputChange}
                      className="w-full bg-transparent border border-line py-3 px-4 text-xs font-body text-ink focus:outline-none focus:border-ink"
                    />
                  </div>
                </div>
              </div>

              {/* Payment Section (Mock) */}
              <div>
                <h2 className="text-xs uppercase tracking-widest2 font-body font-bold text-ink pb-3 border-b border-line mb-6">
                  02 — Payment details
                </h2>

                <div className="bg-bone p-4 border border-line/40 flex gap-3 items-start mb-6">
                  <ShieldAlert className="w-5 h-5 text-clay flex-shrink-0 mt-0.5" />
                  <div className="text-xs font-body text-charcoal/80 leading-relaxed">
                    <p className="font-semibold text-ink uppercase tracking-wider text-[10px]">Demo Environment</p>
                    <p className="mt-1">
                      No real financial transaction will be processed. You can enter any mock credentials to test the e-commerce purchase flow.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="col-span-1 md:col-span-2">
                    <label htmlFor="cardName" className="block text-[9px] uppercase tracking-widest2 font-body text-charcoal/60 mb-2">
                      Name on Card
                    </label>
                    <input
                      required
                      type="text"
                      id="cardName"
                      name="cardName"
                      value={formData.cardName}
                      onChange={handleInputChange}
                      className="w-full bg-transparent border border-line py-3 px-4 text-xs font-body text-ink focus:outline-none focus:border-ink"
                    />
                  </div>

                  <div className="col-span-1 md:col-span-2">
                    <label htmlFor="cardNumber" className="block text-[9px] uppercase tracking-widest2 font-body text-charcoal/60 mb-2">
                      Card Number
                    </label>
                    <div className="relative">
                      <input
                        required
                        type="text"
                        id="cardNumber"
                        name="cardNumber"
                        placeholder="•••• •••• •••• ••••"
                        value={formData.cardNumber}
                        onChange={handleInputChange}
                        className="w-full bg-transparent border border-line py-3 pl-10 pr-4 text-xs font-body text-ink focus:outline-none focus:border-ink"
                      />
                      <CreditCard className="w-4 h-4 text-charcoal/40 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="cardExpiry" className="block text-[9px] uppercase tracking-widest2 font-body text-charcoal/60 mb-2">
                      Expiration Date
                    </label>
                    <input
                      required
                      type="text"
                      id="cardExpiry"
                      name="cardExpiry"
                      placeholder="MM / YY"
                      value={formData.cardExpiry}
                      onChange={handleInputChange}
                      className="w-full bg-transparent border border-line py-3 px-4 text-xs font-body text-ink focus:outline-none focus:border-ink"
                    />
                  </div>

                  <div>
                    <label htmlFor="cardCvv" className="block text-[9px] uppercase tracking-widest2 font-body text-charcoal/60 mb-2">
                      Security Code (CVV)
                    </label>
                    <input
                      required
                      type="password"
                      id="cardCvv"
                      name="cardCvv"
                      placeholder="•••"
                      maxLength={4}
                      value={formData.cardCvv}
                      onChange={handleInputChange}
                      className="w-full bg-transparent border border-line py-3 px-4 text-xs font-body text-ink focus:outline-none focus:border-ink"
                    />
                  </div>
                </div>
              </div>

              {/* Submit CTA */}
              <div className="pt-4 border-t border-line/30">
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-5 text-xs font-semibold"
                >
                  {isSubmitting ? "Processing Order..." : `Place Order — ${formatPrice(total)}`}
                </Button>
              </div>

            </form>
          </div>

          {/* Right Column: Order Details Sidebar (Sticky) */}
          <div className="lg:col-span-5 lg:sticky lg:top-[120px] bg-bone p-6 border border-line/30 flex flex-col gap-6">
            <h2 className="text-xs uppercase tracking-widest2 font-body font-bold text-ink pb-3 border-b border-line/40">
              Your Order
            </h2>

            {/* Scrollable Items review */}
            <div className="max-h-[300px] overflow-y-auto pr-1 flex flex-col divide-y divide-line/30">
              {items.map((item) => (
                <div key={`${item.id}-${item.color.name}-${item.size}`} className="py-4 flex gap-4 items-center">
                  <div className="relative w-12 aspect-[3/4] bg-cream border border-line/20 flex-shrink-0">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="48px"
                      className="object-cover object-center"
                    />
                  </div>
                  <div className="flex-grow text-xs font-body">
                    <h3 className="font-medium text-ink uppercase tracking-wide truncate max-w-[180px]">{item.name}</h3>
                    <p className="text-[10px] text-charcoal/70 uppercase tracking-widest2 mt-0.5">
                      Size: {item.size} / Qty: {item.quantity}
                    </p>
                  </div>
                  <span className="text-xs font-semibold font-body text-ink text-right">
                    {formatPrice(item.price * item.quantity)}
                  </span>
                </div>
              ))}
            </div>

            {/* Calculations */}
            <div className="border-t border-line/40 pt-4 flex flex-col gap-3 text-xs tracking-wider uppercase font-body text-charcoal">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-semibold text-ink">{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping</span>
                <span className="font-semibold text-ink">
                  {shipping === 0 ? "Complimentary" : formatPrice(shipping)}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Tax</span>
                <span className="font-semibold text-ink">{formatPrice(tax)}</span>
              </div>
            </div>

            <div className="border-t border-line/40 pt-4 flex justify-between items-center text-sm font-body font-bold text-ink">
              <span className="uppercase tracking-widest2">Total</span>
              <span>{formatPrice(total)}</span>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}
