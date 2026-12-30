import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import { SiteLayouts } from "@/site-layouts/site-layouts";
import "./globals.css";

/**
 * Load Poppins font across all weights and styles for the application.
 */
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
  variable: "--font-poppins",
});

/**
 * Global SEO metadata for Lumina Estate.
 */
export const metadata: Metadata = {
  title: "Lumina Estate",
  description: "this project for real estate general",
};

/**
 * Root layout applying Poppins typography and the global SiteLayouts shell.
 */
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} ${poppins.className} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-linear-to-br from-brand-cream via-brand-peach/60 to-brand-pink/30">
        <SiteLayouts>{children}</SiteLayouts>
      </body>
    </html>
  );
}
