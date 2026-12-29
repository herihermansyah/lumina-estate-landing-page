import { Logo } from "@/components/logo";
import { MenuNavigation } from "@/components/menu-navigation";

/**
 * Glassmorphism site footer with responsive desktop/mobile layout and copyright.
 */
export function Footer() {
  return (
    <div className="w-full border-t border-white/20 bg-white/10 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 px-4 py-8 sm:px-6 lg:px-8">
        {/* Top row: side-by-side on desktop, stacked on mobile */}
        <div className="flex w-full flex-col items-center justify-between gap-6 md:flex-row">
          <Logo />
          <MenuNavigation
            orientation="vertical"
            className="md:flex-row md:gap-5"
          />
        </div>

        {/* Bottom row: copyright */}
        <p className="text-center text-xs text-white/70">
          &copy; 2026 Lumina Estate. All rights reserved.
        </p>
      </div>
    </div>
  );
}
