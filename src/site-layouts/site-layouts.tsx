import * as React from "react";
import { Header } from "./header";
import { Footer } from "./footer";

export interface SiteLayoutsProps {
  children: React.ReactNode;
}

/**
 * Main page shell wrapping every route with a sticky header,
 * flexible main content area, and footer.
 */
export function SiteLayouts({ children }: SiteLayoutsProps) {
  return (
    <div className="flex min-h-screen flex-col">
      {/* Sticky glassmorphism header */}
      <header className="sticky top-0 z-10 w-full">
        <Header />
      </header>

      {/* Main page content grows to fill available height */}
      <main className="grow">{children}</main>

      {/* Site footer */}
      <footer>
        <Footer />
      </footer>
    </div>
  );
}
