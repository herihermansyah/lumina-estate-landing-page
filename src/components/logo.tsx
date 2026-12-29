import { DoorOpen } from "lucide-react";
import { cn } from "@/libs/cn";

export interface LogoProps {
  className?: string;
}

/**
 * Brand logo component combining the DoorOpen icon and the Lumina Estate heading.
 */
export function Logo({ className }: LogoProps) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <DoorOpen className="h-7 w-7 text-brand-primary" aria-hidden="true" />
      <h1 className="text-xl font-bold tracking-tight text-white">
        Lumina Estate
      </h1>
    </div>
  );
}
