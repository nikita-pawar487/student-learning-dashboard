"use client";

import * as LucideIcons from "lucide-react";
import { BentoTile } from "@/components/ui/BentoTile";
import { AnimatedProgressBar } from "@/components/ui/AnimatedProgressBar";
import type { Course } from "@/types";

interface CourseCardProps {
  course: Course;
  colorIndex: number;
}

/** Gradient combos per card index for visual variety */
const CARD_THEMES = [
  { glow: "cyan" as const, gradient: "from-accent-cyan/8 to-accent-blue/5", bar: "from-accent-cyan to-accent-blue", badge: "bg-accent-cyan/10 text-accent-cyan border-accent-cyan/20" },
  { glow: "violet" as const, gradient: "from-accent-violet/8 to-accent-blue/5", bar: "from-accent-violet to-accent-blue", badge: "bg-accent-violet/10 text-accent-violet border-accent-violet/20" },
  { glow: "emerald" as const, gradient: "from-accent-emerald/8 to-accent-cyan/5", bar: "from-accent-emerald to-accent-cyan", badge: "bg-accent-emerald/10 text-accent-emerald border-accent-emerald/20" },
  { glow: "amber" as const, gradient: "from-accent-amber/8 to-accent-rose/5", bar: "from-accent-amber to-accent-rose", badge: "bg-accent-amber/10 text-accent-amber border-accent-amber/20" },
];

function DynamicIcon({ name, className }: { name: string; className?: string }) {
  // Safely look up icon from lucide-react
  const Icon = (LucideIcons as unknown as Record<string, React.ElementType>)[name];
  if (!Icon) {
    const Fallback = LucideIcons.BookOpen;
    return <Fallback className={className} />;
  }
  return <Icon className={className} />;
}

export function CourseCard({ course, colorIndex }: CourseCardProps) {
  const theme = CARD_THEMES[colorIndex % CARD_THEMES.length];

  return (
    <BentoTile glowColor={theme.glow} className="p-5">
      {/* Gradient mesh background */}
      <div
        className={`absolute inset-0 bg-gradient-to-br ${theme.gradient} pointer-events-none`}
      />

      <div className="relative">
        {/* Icon + Badge Row */}
        <div className="flex items-start justify-between mb-4">
          <div
            className={`w-10 h-10 rounded-xl flex items-center justify-center ${theme.badge} border`}
          >
            <DynamicIcon name={course.icon_name} className="w-5 h-5" />
          </div>
          <span
            className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${theme.badge}`}
          >
            {course.progress}%
          </span>
        </div>

        {/* Title */}
        <h3 className="text-sm font-semibold text-text-primary leading-snug mb-3 line-clamp-2">
          {course.title}
        </h3>

        {/* Progress */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs text-text-muted">
            <span>Progress</span>
            <span>{course.progress} / 100</span>
          </div>
          <AnimatedProgressBar value={course.progress} color={theme.bar} />
        </div>
      </div>
    </BentoTile>
  );
}
