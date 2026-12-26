"use client";

import { useEffect, useState, type ReactNode } from "react";

import { cn } from "@/utils/cn";

interface HomeHeaderProps {
  children: ReactNode;
}

export function HomeHeader({ children }: HomeHeaderProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={cn(
        "fixed inset-x-0 top-0 z-header transition-[background-color,box-shadow,border-color] duration-200",
        scrolled
          ? "border-b border-border bg-surface shadow-header lg:border-[#e3eafb]"
          : "bg-surface/85 backdrop-blur-md lg:border-b lg:border-[#e3eafb] lg:bg-surface",
      )}
    >
      {children}
    </div>
  );
}
