import type { ReactNode } from "react";

import { cn } from "@/utils/cn";

export function HeroSubtitle({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p className={cn("max-w-xl text-base font-medium text-ink sm:text-lg lg:text-lead", className)}>
      {children}
    </p>
  );
}
