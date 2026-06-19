"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

interface AccordionItemProps {
  title: string;
  children: React.ReactNode;
}

export function AccordionItem({ title, children }: AccordionItemProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-line/40 py-4">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex justify-between items-center text-xs uppercase tracking-widest2 font-body font-semibold text-ink focus:outline-none py-1"
      >
        <span>{title}</span>
        <ChevronDown
          className={`w-4 h-4 text-charcoal transition-transform duration-300 ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      <div
        className={`grid transition-all duration-300 ease-in-out ${
          isOpen ? "grid-rows-[1fr] opacity-100 mt-3" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <div className="text-xs md:text-sm font-body text-charcoal leading-relaxed pr-4">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Accordion({ children }: { children: React.ReactNode }) {
  return <div className="mt-8 border-t border-line/40">{children}</div>;
}
