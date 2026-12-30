"use client";

import * as React from "react";
import Image from "next/image";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MotionInView } from "@/components/ui/motion-wrapper";

export interface VillaItem {
  id: number;
  image: string;
  name: string;
  description: string;
  price: string;
}

/**
 * Collection of 10 featured villas displayed in the gallery section.
 */
const VILLAS: VillaItem[] = [
  {
    id: 1,
    image:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80",
    name: "Villa Serenity",
    description:
      "Modern tropical residence with private infinity pool and lush garden views.",
    price: "$450,000",
  },
  {
    id: 2,
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80",
    name: "Villa Horizon",
    description:
      "Open-concept glass architecture designed for natural daylight and breeze.",
    price: "$520,000",
  },
  {
    id: 3,
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80",
    name: "Villa Aurelia",
    description:
      "Minimalist two-story family home in a serene, gated neighborhood.",
    price: "$395,000",
  },
  {
    id: 4,
    image:
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=800&q=80",
    name: "Villa Solis",
    description:
      "Sunlit courtyard villa featuring sustainable timber and stone finishes.",
    price: "$480,000",
  },
  {
    id: 5,
    image:
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=800&q=80",
    name: "Villa Veranda",
    description:
      "Spacious outdoor terrace ideal for weekend gatherings and relaxation.",
    price: "$410,000",
  },
  {
    id: 6,
    image:
      "https://images.unsplash.com/photo-1600573472550-8090b5e0745e?auto=format&fit=crop&w=800&q=80",
    name: "Villa Celestia",
    description:
      "Elevated hillside retreat offering panoramic sunset views.",
    price: "$610,000",
  },
  {
    id: 7,
    image:
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=800&q=80",
    name: "Villa Maris",
    description:
      "Contemporary coastal-inspired villa with seamless indoor-outdoor living.",
    price: "$540,000",
  },
  {
    id: 8,
    image:
      "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=800&q=80",
    name: "Villa Oasis",
    description:
      "Tranquil sanctuary surrounded by mature trees and private water features.",
    price: "$495,000",
  },
  {
    id: 9,
    image:
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=800&q=80",
    name: "Villa Lumina",
    description:
      "Signature architectural residence crafted for modern luxury living.",
    price: "$680,000",
  },
  {
    id: 10,
    image:
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80",
    name: "Villa Elysium",
    description:
      "Exclusive smart-home estate with private lounge and landscaped grounds.",
    price: "$720,000",
  },
];

/**
 * Gallery section displaying 4 villas initially with a toggle to view all 10.
 */
export function Gallery() {
  const [showAll, setShowAll] = React.useState(false);

  // Show only the first 4 villas until the user clicks "View More"
  const visibleVillas = showAll ? VILLAS : VILLAS.slice(0, 4);

  return (
    <section
      id="gallery"
      className="mx-auto max-w-7xl px-4 py-12 sm:px-6 md:py-20 lg:px-8"
    >
      <MotionInView className="mb-8 text-center">
        <h2 className="text-2xl font-bold tracking-tight text-brand-primary sm:text-3xl">
          Exclusive Property Gallery
        </h2>
        <p className="mt-2 text-sm text-brand-primary/80 sm:text-base">
          Explore our curated collection of modern villas and family residences.
        </p>
      </MotionInView>

      {/* Responsive layout: flex-col on mobile, 4-column grid on desktop (768px+) */}
      <div className="flex flex-col gap-5 md:grid md:grid-cols-4 md:gap-5">
        {visibleVillas.map((villa) => (
          <MotionInView key={villa.id} className="h-full">
            <Card className="flex h-full flex-col overflow-hidden border-brand-cream/50 bg-brand-cream/25 text-brand-primary shadow-lg shadow-brand-primary/10">
              <div className="relative h-48 w-full overflow-hidden">
                <Image
                  src={villa.image}
                  alt={villa.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 25vw"
                  className="object-cover transition-transform duration-300 hover:scale-105"
                />
              </div>

              <CardHeader className="p-4 pb-2">
                <CardTitle className="text-lg text-brand-primary">
                  {villa.name}
                </CardTitle>
              </CardHeader>

              <CardContent className="grow p-4 pt-0">
                <CardDescription className="text-xs leading-relaxed text-brand-primary/80">
                  {villa.description}
                </CardDescription>
              </CardContent>

              <CardFooter className="p-4 pt-0">
                <span className="text-base font-bold text-brand-pink">
                  {villa.price}
                </span>
              </CardFooter>
            </Card>
          </MotionInView>
        ))}
      </div>

      {/* Toggle button to expand or collapse the gallery */}
      <div className="mt-8 flex justify-center">
        <Button
          type="button"
          variant="primary"
          size="medium"
          onClick={() => setShowAll((prev) => !prev)}
          className="bg-brand-primary text-brand-cream border-brand-cream/40 hover:bg-brand-pink"
        >
          {showAll ? "Show Less" : "View More"}
        </Button>
      </div>
    </section>
  );
}
