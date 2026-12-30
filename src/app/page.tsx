import { Hero } from "@/components/sections/hero";
import { Gallery } from "@/components/sections/gallery";
import { About } from "@/components/sections/about";
import { Contact } from "@/components/sections/contact";

/**
 * Main landing page combining all four Lumina Estate sections.
 */
export default function HomePage() {
  return (
    <>
      <Hero />
      <Gallery />
      <About />
      <Contact />
    </>
  );
}
