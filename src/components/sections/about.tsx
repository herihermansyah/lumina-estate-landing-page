import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { MotionInView } from "@/components/ui/motion-wrapper";

/**
 * About Us section presenting Lumina Estate's mission and architectural values.
 */
export function About() {
  return (
    <section
      id="about-us"
      className="mx-auto max-w-7xl px-4 py-12 sm:px-6 md:py-20 lg:px-8"
    >
      <MotionInView>
        <Card className="border-brand-cream/50 bg-brand-cream/25 text-brand-primary shadow-xl shadow-brand-primary/10">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl font-bold text-brand-primary sm:text-3xl">
              About Lumina Estate
            </CardTitle>
            <CardDescription className="mx-auto max-w-2xl text-sm text-brand-primary/80 sm:text-base">
              Crafting timeless residences where modern architecture meets
              serene, sustainable living.
            </CardDescription>
          </CardHeader>

          <CardContent className="mx-auto max-w-3xl space-y-4 text-center text-sm leading-relaxed text-brand-primary/85 sm:text-base">
            <p>
              For over a decade, Lumina Estate has helped families and
              discerning investors discover homes that balance refined design
              with everyday comfort. Every property in our portfolio is
              thoughtfully selected for its architectural integrity, natural
              surroundings, and long-term neighborhood value.
            </p>
            <p>
              From private tropical villas to contemporary urban sanctuaries,
              our dedicated team guides you through every step—from private
              viewings to transparent legal closing—so your next chapter begins
              with confidence.
            </p>
          </CardContent>
        </Card>
      </MotionInView>
    </section>
  );
}
