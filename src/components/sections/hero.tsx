import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Button } from "../ui/button";
import { MotionOpen, MotionPress } from "../ui/motion-wrapper";

export interface HeroStat {
  label: string;
  value: string;
}

/**
 * Key achievement metrics displayed in the hero section.
 */
const HERO_STATS: HeroStat[] = [
  { label: "Properties Sold", value: "250+" },
  { label: "Years of Experience", value: "10+" },
  { label: "Satisfied Clients", value: "99%" },
];

/**
 * Hero section featuring brand value proposition, CTAs, stats, and a featured villa image.
 */
export function Hero() {
  return (
    <section
      id="home"
      className="mx-auto max-w-7xl px-4 py-12 sm:px-6 md:py-20 lg:px-8"
    >
      <div className="flex flex-col items-center gap-5 md:flex-row md:items-center md:justify-between md:gap-10">
        {/* Left column: headline, description, CTAs, and stats */}
        <MotionOpen direction="up" className="flex flex-1 flex-col gap-6">
          <div className="inline-flex w-fit items-center rounded-full border border-brand-cream/50 bg-brand-cream/30 px-4 py-1.5 text-xs font-semibold text-brand-primary backdrop-blur-md">
            Lumina Estate
          </div>

          <h2 className="text-3xl font-bold leading-tight tracking-tight text-brand-primary sm:text-4xl lg:text-5xl">
            Temukan Rumah Impian Anda Bersama Kami
          </h2>

          <p className="max-w-xl text-sm leading-relaxed text-brand-primary/85 sm:text-base">
            Kami menghadirkan pilihan properti eksklusif dengan desain
            arsitektur modern, lingkungan asri, dan lokasi strategis yang
            dirancang untuk kenyamanan investasi jangka panjang keluarga Anda.
          </p>

          {/* Action buttons */}
          <div className="flex flex-wrap items-center gap-4">
            <MotionPress>
              <a href="#contact-us">
                <Button
                  variant="primary"
                  size="large"
                  className="gap-2 bg-brand-primary text-brand-cream border-brand-cream/40 hover:bg-brand-pink"
                >
                  Contact Me
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </a>
            </MotionPress>

            <MotionPress>
              <a href="#about-us">
                <Button
                  variant="outline"
                  size="large"
                  className="border-brand-primary/40 bg-brand-cream/25 text-brand-primary hover:bg-brand-cream/45"
                >
                  Learn More
                </Button>
              </a>
            </MotionPress>
          </div>

          {/* Key statistics */}
          <div className="mt-2 grid grid-cols-3 gap-4 rounded-2xl border border-brand-cream/50 bg-brand-cream/25 p-4 backdrop-blur-md shadow-lg shadow-brand-primary/10">
            {HERO_STATS.map((stat) => (
              <div key={stat.label} className="flex flex-col">
                <span className="text-xl font-bold text-brand-primary sm:text-2xl">
                  {stat.value}
                </span>
                <span className="text-xs font-medium text-brand-primary/80">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </MotionOpen>

        {/* Right column: featured villa image with bottom-left badge */}
        <MotionOpen
          direction="left"
          delay={0.15}
          className="relative w-full flex-1"
        >
          <div className="relative h-80 w-full overflow-hidden rounded-3xl border border-brand-cream/50 bg-brand-cream/20 shadow-xl shadow-brand-primary/15 backdrop-blur-md sm:h-96 lg:h-115">
            <Image
              src="https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80"
              alt="Luxury modern villa by Lumina Estate"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />

            {/* Bottom-left Glassmorphism badge */}
            <div className="absolute bottom-4 left-4 rounded-xl border border-brand-cream/60 bg-brand-cream/40 px-4 py-2 text-xs font-semibold text-brand-primary shadow-md backdrop-blur-md sm:text-sm">
              Villa Exclusive
            </div>
          </div>
        </MotionOpen>
      </div>
    </section>
  );
}
