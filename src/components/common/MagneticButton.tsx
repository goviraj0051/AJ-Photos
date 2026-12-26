import type { MouseEventHandler, PointerEvent as ReactPointerEvent, ReactNode } from "react";
import { useRef } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

interface MagneticButtonProps {
  ariaLabel?: string;
  children: ReactNode;
  className?: string;
  href: string;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
  rel?: string;
  target?: "_blank" | "_self";
  variant?: "primary" | "outline";
}

export default function MagneticButton({
  ariaLabel,
  children,
  className = "",
  href,
  onClick,
  rel,
  target,
  variant = "primary",
}: MagneticButtonProps) {
  const buttonRef = useRef<HTMLAnchorElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 180, damping: 16, mass: 0.2 });
  const y = useSpring(rawY, { stiffness: 180, damping: 16, mass: 0.2 });

  const handlePointerMove = (event: ReactPointerEvent<HTMLAnchorElement>) => {
    const bounds = buttonRef.current?.getBoundingClientRect();
    if (!bounds || event.pointerType !== "mouse" || shouldReduceMotion) {
      return;
    }

    const offsetX = (event.clientX - bounds.left - bounds.width / 2) * 0.16;
    const offsetY = (event.clientY - bounds.top - bounds.height / 2) * 0.16;
    rawX.set(Math.max(-7, Math.min(7, offsetX)));
    rawY.set(Math.max(-5, Math.min(5, offsetY)));
  };

  const handlePointerLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  const variantClass =
    variant === "primary"
      ? "border-ink bg-ink text-paper hover:bg-transparent hover:text-ink"
      : "border-ink/35 bg-transparent text-ink hover:border-ink hover:text-ink";

  return (
    <motion.a
      className={`magnetic-button ${variantClass} ${className}`}
      aria-label={ariaLabel}
      href={href}
      onClick={onClick}
      onPointerLeave={handlePointerLeave}
      onPointerMove={handlePointerMove}
      ref={buttonRef}
      rel={rel}
      style={{ x, y }}
      target={target}
      whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
    >
      {children}
    </motion.a>
  );
}
