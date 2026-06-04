"use client";

import { useEffect, useRef } from "react";
import { motion, useAnimation, useInView } from "framer-motion";

interface AnimatedProgressBarProps {
  value: number; // 0–100
  color?: string;
  height?: string;
}

export function AnimatedProgressBar({
  value,
  color = "from-accent-cyan to-accent-blue",
  height = "h-1.5",
}: AnimatedProgressBarProps) {
  const controls = useAnimation();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-20px" });

  useEffect(() => {
    if (inView) {
      controls.start({
        width: `${value}%`,
        transition: {
          duration: 1.2,
          ease: [0.34, 1.06, 0.64, 1], // custom spring-like easing
          delay: 0.2,
        },
      });
    }
  }, [inView, value, controls]);

  return (
    <div
      ref={ref}
      className={`progress-track w-full ${height}`}
      role="progressbar"
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <motion.div
        initial={{ width: "0%" }}
        animate={controls}
        className={`h-full rounded-full bg-gradient-to-r ${color}`}
      />
    </div>
  );
}
