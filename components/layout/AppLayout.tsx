"use client";

import React, { useState } from "react";
import AnnouncementBar from "./AnnouncementBar";
import Header from "./Header";
import Footer from "./Footer";
import CartDrawer from "../cart/CartDrawer";
import Cursor from "../ui/Cursor";
import SmoothScrollProvider from "./SmoothScrollProvider";
import SearchOverlay from "../search/SearchOverlay";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  return (
    <SmoothScrollProvider>
      <div className="min-h-screen flex flex-col justify-between">
        <div className="flex flex-col flex-grow">
          <AnnouncementBar />
          <Header onSearchClick={() => setIsSearchOpen(true)} />
          <main className="flex-grow">{children}</main>
        </div>
        <Footer />
      </div>

      {/* Drawer and Overlays */}
      <CartDrawer />
      <SearchOverlay isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
      <Cursor />
    </SmoothScrollProvider>
  );
}
