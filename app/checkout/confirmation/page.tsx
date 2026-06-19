"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import Button from "@/components/ui/Button";
import { CheckCircle2 } from "lucide-react";

function ConfirmationContent() {
  const searchParams = useSearchParams();
  const orderNumber = searchParams.get("order") || "LUM-000000";

  return (
    <div className="flex flex-col items-center justify-center text-center gap-6 py-20">
      <CheckCircle2 className="w-12 h-12 text-clay stroke-[1.2] animate-bounce" />
      <span className="text-[10px] uppercase tracking-widest2 font-body font-medium text-clay">
        Success
      </span>
      <h1 className="font-display font-light text-4xl md:text-5xl text-ink uppercase tracking-wide">
        Order Confirmed
      </h1>
      <p className="font-body text-charcoal text-xs md:text-sm max-w-md leading-relaxed">
        Thank you for your purchase. Your order has been registered and is being processed at our Paris atelier.
      </p>

      <div className="bg-bone border border-line/45 px-8 py-6 max-w-sm w-full font-body mt-4">
        <p className="text-[9px] uppercase tracking-widest2 text-charcoal/60">Order Number</p>
        <p className="text-lg font-bold text-ink mt-1.5 uppercase tracking-wider">{orderNumber}</p>
      </div>

      <p className="font-body text-charcoal/70 text-[11px] max-w-xs mt-2 leading-relaxed">
        A confirmation email containing receipt and tracking details will be sent shortly.
      </p>

      <Link href="/collections" className="mt-8">
        <Button variant="primary" className="px-10 py-5">
          Continue Shopping
        </Button>
      </Link>
    </div>
  );
}

export default function ConfirmationPage() {
  return (
    <div className="py-24 bg-cream min-h-[80vh] flex items-center justify-center border-t border-line/30">
      <div className="max-w-[1600px] mx-auto px-6 md:px-12 w-full">
        <Suspense
          fallback={
            <div className="text-center text-xs uppercase tracking-widest2 font-body text-charcoal">
              Loading confirmation...
            </div>
          }
        >
          <ConfirmationContent />
        </Suspense>
      </div>
    </div>
  );
}
