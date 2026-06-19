import type { Metadata } from "next";
import { fraunces, inter } from "./fonts";
import "./globals.css";
import AppLayout from "@/components/layout/AppLayout";

export const metadata: Metadata = {
  title: "LUMIÈRE — Premium Fashion Store",
  description: "Wear the Light. A quiet-luxury, minimalist fashion brand offering refined ready-to-wear clothing and accessories.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-cream font-body text-ink">
        <AppLayout>{children}</AppLayout>
      </body>
    </html>
  );
}
