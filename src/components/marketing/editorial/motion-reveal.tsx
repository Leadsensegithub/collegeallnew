"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { useRef, type ReactNode } from "react";

interface MotionRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

/** Smooth scroll-triggered reveal respecting `prefers-reduced-motion`. */
export function MotionReveal({ children, className, delay = 0 }: MotionRevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.14 });
  const shouldReduceMotion = Boolean(useReducedMotion());

  return (
    <motion.div
      ref={ref}
      initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
      animate={inView || shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
      transition={
        shouldReduceMotion ? { duration: 0 } : { duration: 0.42, delay, ease: [0.22, 1, 0.36, 1] }
      }
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface HeroFadeInProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

/** Immediate mount fade-up for above-the-fold hero copy & photography. */
export function HeroFadeIn({ children, className, delay = 0 }: HeroFadeInProps) {
  const shouldReduceMotion = Boolean(useReducedMotion());

  return (
    <motion.div
      initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={
        shouldReduceMotion ? { duration: 0 } : { duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] }
      }
      className={className}
    >
      {children}
    </motion.div>
  );
}
