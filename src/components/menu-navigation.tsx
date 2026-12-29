"use client";

import { cn } from "@/libs/cn";

export interface NavigationItem {
  label: string;
  href: string;
}

/**
 * Primary navigation items pointing to landing page section anchors.
 */
export const NAVIGATION_ITEMS: NavigationItem[] = [
  { label: "Home", href: "#home" },
  { label: "Gallery", href: "#gallery" },
  { label: "About us", href: "#about-us" },
  { label: "Contact us", href: "#contact-us" },
];

export interface MenuNavigationProps {
  orientation?: "horizontal" | "vertical";
  activeHref?: string;
  onItemClick?: (href: string) => void;
  className?: string;
}

/**
 * Semantic navigation menu supporting horizontal desktop and vertical mobile layouts.
 */
export function MenuNavigation({
  orientation = "horizontal",
  activeHref,
  onItemClick,
  className,
}: MenuNavigationProps) {
  return (
    <nav
      aria-label="menu navigation"
      className={cn(
        orientation === "horizontal"
          ? "flex items-center gap-5"
          : "flex flex-col items-center justify-center gap-5",
        className
      )}
    >
      {NAVIGATION_ITEMS.map((item) => {
        const isActive = activeHref === item.href;

        return (
          <a
            key={item.href}
            href={item.href}
            onClick={() => onItemClick?.(item.href)}
            className={cn(
              "text-sm font-medium transition-colors duration-200 hover:text-brand-peach",
              isActive ? "text-brand-primary" : "text-white/85"
            )}
          >
            {item.label}
          </a>
        );
      })}
    </nav>
  );
}
