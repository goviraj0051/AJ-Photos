import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

type RevealDirection = "up" | "left" | "right";

interface SectionRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: RevealDirection;
  once?: boolean;
}

export default function SectionReveal({
  children,
  className,
  delay = 0,
  direction = "up",
  once = true,
}: SectionRevealProps) {
  const shouldReduceMotion = useReducedMotion();
  const distance = shouldReduceMotion ? 0 : 22;
  const hiddenOffset =
    direction === "up"
      ? { y: distance }
      : { x: direction === "left" ? -distance : distance };

  return (
    <motion.div
      className={className}
      initial={shouldReduceMotion ? false : { opacity: 0, ...hiddenOffset }}
      transition={{
        duration: shouldReduceMotion ? 0.01 : 0.7,
        delay: shouldReduceMotion ? 0 : delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      viewport={{ once, amount: 0.18 }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
    >
      {children}
    </motion.div>
  );
}
