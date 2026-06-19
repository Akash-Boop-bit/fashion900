"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight } from "lucide-react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="bg-ink text-cream pt-24 pb-12 border-t border-line/10 z-10 relative">
      <div className="max-w-[1600px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 pb-16 border-b border-line/10">
          
          {/* Newsletter Column */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <span className="text-[10px] uppercase tracking-widest2 font-body font-medium text-clay">
                Newsletter
              </span>
              <h3 className="font-display font-light text-2xl md:text-3xl mt-4 max-w-sm leading-tight text-white">
                Subscribe to receive seasonal stories and private releases.
              </h3>
            </div>
            
            <form onSubmit={handleSubscribe} className="mt-8 relative max-w-md border-b border-line/30 focus-within:border-white transition-colors duration-300">
              {subscribed ? (
                <div className="py-4 text-xs tracking-wider uppercase font-body text-clay animate-fade-in">
                  Thank you for subscribing.
                </div>
              ) : (
                <div className="flex items-center">
                  <input
                    type="email"
                    required
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-transparent text-cream py-4 placeholder:text-charcoal text-xs tracking-wider uppercase font-body focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="p-2 text-cream hover:text-clay transition-colors duration-300"
                    aria-label="Submit email"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </form>
          </div>

          {/* Spacer */}
          <div className="hidden lg:block lg:col-span-1" />

          {/* Links Grid */}
          <div className="lg:col-span-6 grid grid-cols-2 md:grid-cols-3 gap-8">
            {/* Shop Column */}
            <div>
              <h4 className="text-[10px] uppercase tracking-widest2 font-body font-semibold text-charcoal">
                Shop
              </h4>
              <ul className="mt-6 flex flex-col gap-4 text-xs font-body tracking-wider text-bone/80">
                <li>
                  <Link href="/collections/womens-outerwear" className="hover:text-white transition-colors">
                    Womenswear
                  </Link>
                </li>
                <li>
                  <Link href="/collections/menswear" className="hover:text-white transition-colors">
                    Menswear
                  </Link>
                </li>
                <li>
                  <Link href="/collections/accessories" className="hover:text-white transition-colors">
                    Accessories
                  </Link>
                </li>
                <li>
                  <Link href="/collections/atelier-edit" className="hover:text-white transition-colors">
                    The Atelier Edit
                  </Link>
                </li>
              </ul>
            </div>

            {/* Brand Column */}
            <div>
              <h4 className="text-[10px] uppercase tracking-widest2 font-body font-semibold text-charcoal">
                Brand
              </h4>
              <ul className="mt-6 flex flex-col gap-4 text-xs font-body tracking-wider text-bone/80">
                <li>
                  <Link href="/about" className="hover:text-white transition-colors">
                    Our Story
                  </Link>
                </li>
                <li>
                  <Link href="/lookbook" className="hover:text-white transition-colors">
                    Lookbooks
                  </Link>
                </li>
                <li>
                  <span className="opacity-50 cursor-not-allowed">
                    Sustainability
                  </span>
                </li>
                <li>
                  <span className="opacity-50 cursor-not-allowed">
                    Journal
                  </span>
                </li>
              </ul>
            </div>

            {/* Customer Care Column */}
            <div>
              <h4 className="text-[10px] uppercase tracking-widest2 font-body font-semibold text-charcoal">
                Assistance
              </h4>
              <ul className="mt-6 flex flex-col gap-4 text-xs font-body tracking-wider text-bone/80">
                <li>
                  <span className="opacity-50 cursor-not-allowed">
                    Contact Us
                  </span>
                </li>
                <li>
                  <span className="opacity-50 cursor-not-allowed">
                    Shipping & Returns
                  </span>
                </li>
                <li>
                  <span className="opacity-50 cursor-not-allowed">
                    Store Locator
                  </span>
                </li>
                <li>
                  <span className="opacity-50 cursor-not-allowed">
                    FAQs
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="mt-12 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 text-[10px] uppercase tracking-widest2 font-body text-charcoal">
          <div className="flex flex-col md:flex-row gap-4 md:gap-8">
            <p>© {new Date().getFullYear()} LUMIÈRE. All rights reserved.</p>
            <div className="flex gap-4">
              <span className="opacity-50 cursor-not-allowed">Privacy</span>
              <span className="opacity-50 cursor-not-allowed">Terms</span>
            </div>
          </div>
          <p className="tracking-widest">Paris — Milan — Tokyo</p>
        </div>
      </div>
    </footer>
  );
}
