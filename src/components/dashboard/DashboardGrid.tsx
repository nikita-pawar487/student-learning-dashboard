"use client";

import { motion } from "framer-motion";
import { HeroTile } from "./HeroTile";
import { ActivityTile } from "./ActivityTile";

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1,
    },
  },
};

interface DashboardGridProps {
  children: React.ReactNode; // CoursesSection (streamed in)
}

/**
 * Bento grid container.
 * Hero and Activity tiles are static (no DB needed).
 * Course tiles arrive via Suspense / streaming from the server.
 */
export function DashboardGrid({ children }: DashboardGridProps) {
  return (
    <section
      className="p-4 md:p-6 lg:p-8 min-h-full"
      aria-label="Dashboard content"
    >
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5 max-w-7xl mx-auto"
      >
        {/* Hero — spans full width */}
        <div className="col-span-1 md:col-span-2 lg:col-span-3">
          <HeroTile />
        </div>

        {/* Courses section — takes 2/3 width on large screens */}
        <div className="col-span-1 md:col-span-2 lg:col-span-2">
          {children}
        </div>

        {/* Activity — takes 1/3 width on large screens */}
        <div className="col-span-1 md:col-span-2 lg:col-span-1">
          <ActivityTile />
        </div>
      </motion.div>
    </section>
  );
}
