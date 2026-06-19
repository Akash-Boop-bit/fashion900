"use client";

import { useState, useEffect } from "react";

const announcements = [
  "Complimentary shipping on orders over $200",
  "Discover the Atelier Edit — Limited Edition Release",
  "Quiet luxury essentials, handcrafted with care in Italy",
];

export default function AnnouncementBar() {
  const [index, setIndex] = useState(0);
  const [fade, setFade] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setFade(false);
      setTimeout(() => {
        setIndex((prevIndex) => (prevIndex + 1) % announcements.length);
        setFade(true);
      }, 500); // Wait for fade-out before changing message
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full bg-ink text-cream py-2.5 text-center border-b border-line/10 z-50 relative overflow-hidden">
      <p
        className={`text-[10px] uppercase tracking-widest2 font-body transition-opacity duration-500 ease-in-out ${
          fade ? "opacity-100" : "opacity-0"
        }`}
      >
        {announcements[index]}
      </p>
    </div>
  );
}
