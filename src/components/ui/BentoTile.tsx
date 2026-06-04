"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

/** Framer Motion variants for staggered entrance */
export const tileVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring" as const,
      stiffness: 260,
      damping: 22,
    },
  },
};

interface BentoTileProps {
  children: React.ReactNode;
  className?: string;
  glowColor?: "cyan" | "blue" | "violet" | "emerald" | "amber" | "rose";
  /** If true, wraps with motion.article for stagger animation */
  animated?: boolean;
}

const GLOW_CLASSES: Record<string, string> = {
  cyan: "hover:shadow-glow-cyan hover:border-accent-cyan/30",
  blue: "hover:shadow-glow-blue hover:border-accent-blue/30",
  violet: "hover:shadow-glow-violet hover:border-accent-violet/30",
  emerald: "hover:shadow-[0_0_20px_rgba(16,185,129,0.2)] hover:border-accent-emerald/30",
  amber: "hover:shadow-[0_0_20px_rgba(245,158,11,0.2)] hover:border-accent-amber/30",
  rose: "hover:shadow-[0_0_20px_rgba(244,63,94,0.2)] hover:border-accent-rose/30",
};

export function BentoTile({
  children,
  className,
  glowColor = "blue",
  animated = true,
}: BentoTileProps) {
  const baseClasses = cn(
    "relative rounded-2xl bg-surface border border-surface-border",
    "shadow-tile overflow-hidden noise-overlay",
    "transition-[border-color,box-shadow] duration-300",
    GLOW_CLASSES[glowColor],
    className
  );

  if (!animated) {
    return <article className={baseClasses}>{children}</article>;
  }

  return (
    <motion.article
      variants={tileVariants}
      whileHover={{
        scale: 1.015,
        transition: { type: "spring", stiffness: 300, damping: 20 },
      }}
      className={baseClasses}
    >
      {children}
    </motion.article>
  );
}
