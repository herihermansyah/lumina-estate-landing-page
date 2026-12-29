"use client";

import * as React from "react";
import { Menu, X } from "lucide-react";
import { Logo } from "@/components/logo";
import { MenuNavigation } from "@/components/menu-navigation";
import { Button } from "@/components/ui/button";
import { MotionPresence } from "@/components/ui/motion-wrapper";
import { cn } from "@/libs/cn";

/**
 * Glassmorphism site header with scroll-hide behavior, active link highlighting,
 * and an animated mobile hamburger menu.
 */
export function Header() {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const [isHidden, setIsHidden] = React.useState(false);
  const [activeHref, setActiveHref] = React.useState("#home");

  const headerRef = React.useRef<HTMLDivElement>(null);
  const lastScrollY = React.useRef(0);

  /**
   * Hide the header when scrolling down past 80px, reveal it when scrolling up,
   * and close the mobile menu whenever the user scrolls.
   */
  React.useEffect(() => {
    function handleScroll() {
      const currentScrollY = window.scrollY;

      if (currentScrollY > lastScrollY.current && currentScrollY > 80) {
        setIsHidden(true);
      } else if (currentScrollY < lastScrollY.current) {
        setIsHidden(false);
      }

      lastScrollY.current = currentScrollY;

      // Close mobile menu on scroll
      setIsMenuOpen(false);
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  /**
   * Close the mobile menu when clicking or tapping outside the header container.
   */
  React.useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        isMenuOpen &&
        headerRef.current &&
        !headerRef.current.contains(event.target as Node)
      ) {
        setIsMenuOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isMenuOpen]);

  /**
   * Update the active navigation item and close the mobile menu on selection.
   */
  function handleMenuItemClick(href: string) {
    setActiveHref(href);
    setIsMenuOpen(false);
  }

  return (
    <div
      ref={headerRef}
      className={cn(
        "w-full border-b border-white/20 bg-white/10 backdrop-blur-md shadow-lg shadow-black/10 transition-transform duration-300",
        isHidden ? "-translate-y-full" : "translate-y-0"
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <a href="#home" onClick={() => handleMenuItemClick("#home")}>
          <Logo />
        </a>

        {/* Desktop Navigation */}
        <div className="hidden md:flex md:items-center">
          <MenuNavigation
            orientation="horizontal"
            activeHref={activeHref}
            onItemClick={handleMenuItemClick}
          />
        </div>

        {/* Mobile Hamburger Toggle */}
        <div className="flex items-center md:hidden">
          <Button
            type="button"
            variant="ghost"
            size="small"
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            onClick={() => setIsMenuOpen((prev) => !prev)}
          >
            {isMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </Button>
        </div>
      </div>

      {/* Mobile Dropdown Menu (animated from top to bottom) */}
      <MotionPresence
        isOpen={isMenuOpen}
        direction="down"
        className="border-t border-white/15 bg-white/10 px-4 py-6 backdrop-blur-lg md:hidden"
      >
        <MenuNavigation
          orientation="vertical"
          activeHref={activeHref}
          onItemClick={handleMenuItemClick}
        />
      </MotionPresence>
    </div>
  );
}
