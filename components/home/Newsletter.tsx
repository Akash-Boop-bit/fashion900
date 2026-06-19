"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import Button from "../ui/Button";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <section className="py-24 md:py-36 bg-ink text-cream border-t border-line/10 z-10 relative flex items-center justify-center text-center">
      <div className="max-w-xl mx-auto px-6 flex flex-col items-center gap-6 md:gap-8">
        <span className="text-[10px] uppercase tracking-widest2 font-body font-medium text-clay">
          Newsletter
        </span>
        
        <h2 className="font-display font-light text-3xl md:text-5xl text-white leading-tight uppercase tracking-wider">
          The Lumière Circle
        </h2>
        
        <p className="font-body text-bone/70 text-xs md:text-sm leading-relaxed max-w-md">
          Join our list to receive seasonal journals, lookbooks, and notifications about private archival releases.
        </p>

        <form onSubmit={handleSubmit} className="w-full max-w-md mt-4 relative">
          {subscribed ? (
            <div className="py-4 text-xs tracking-wider uppercase font-body text-clay animate-fade-in border-b border-line/30">
              Welcome. You have subscribed.
            </div>
          ) : (
            <div className="flex items-center border-b border-line/30 focus-within:border-white transition-colors duration-300">
              <input
                required
                type="email"
                placeholder="YOUR EMAIL ADDRESS"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-transparent text-cream py-4 pl-1 pr-10 placeholder:text-charcoal text-xs tracking-wider uppercase font-body focus:outline-none"
              />
              <button
                type="submit"
                className="p-2 text-cream hover:text-clay transition-colors duration-300 absolute right-1"
                aria-label="Join circle"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </form>

        <p className="text-[9px] text-charcoal tracking-widest uppercase font-body mt-2">
          Respect for inbox integrity. Unsubscribe anytime.
        </p>
      </div>
    </section>
  );
}
