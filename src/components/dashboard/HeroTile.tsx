"use client";

import { motion } from "framer-motion";
import { Flame, Calendar, Clock, TrendingUp } from "lucide-react";
import { BentoTile, tileVariants } from "@/components/ui/BentoTile";
import type { StreakData } from "@/types";

const STREAK: StreakData = {
  current: 14,
  longest: 31,
  thisWeek: 6,
};

const stats = [
  { label: "Current Streak", value: `${STREAK.current}d`, icon: Flame, color: "text-accent-amber" },
  { label: "This Week", value: `${STREAK.thisWeek}/7`, icon: Calendar, color: "text-accent-cyan" },
  { label: "Longest Streak", value: `${STREAK.longest}d`, icon: TrendingUp, color: "text-accent-emerald" },
  { label: "Avg. Daily", value: "1h 24m", icon: Clock, color: "text-accent-violet" },
];

export function HeroTile() {
  const hour = new Date().getHours();
  const greeting =
    hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";

  return (
    <motion.div variants={tileVariants}>
      <BentoTile
        glowColor="cyan"
        animated={false}
        className="p-6 lg:p-8"
      >
        {/* Background gradient mesh */}
        <div className="absolute inset-0 bg-gradient-to-br from-accent-cyan/5 via-transparent to-accent-violet/5 pointer-events-none" />
        <div className="absolute top-0 right-0 w-64 h-64 bg-glow-cyan opacity-30 pointer-events-none -translate-y-1/2 translate-x-1/4" />

        <div className="relative flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          {/* Greeting */}
          <div>
            <p className="text-text-secondary text-sm font-medium mb-1">{greeting} 👋</p>
            <h1 className="text-3xl lg:text-4xl font-bold text-text-primary leading-tight">
              Welcome back,{" "}
              <span className="bg-gradient-to-r from-accent-cyan to-accent-blue bg-clip-text text-transparent">
                Alex
              </span>
            </h1>
            <p className="mt-2 text-text-secondary text-sm">
              You&apos;re on a{" "}
              <span className="text-accent-amber font-semibold">
                {STREAK.current}-day streak
              </span>
              . Keep the momentum going!
            </p>
          </div>

          {/* Streak Badge */}
          <div className="flex items-center gap-2 bg-accent-amber/10 border border-accent-amber/20 rounded-2xl px-5 py-3 self-start lg:self-auto">
            <Flame className="w-7 h-7 text-accent-amber streak-icon" />
            <div>
              <p className="text-2xl font-bold text-accent-amber leading-none">{STREAK.current}</p>
              <p className="text-xs text-text-muted mt-0.5">day streak</p>
            </div>
          </div>
        </div>

        {/* Stats Row */}
        <div className="relative mt-6 grid grid-cols-2 lg:grid-cols-4 gap-3">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="bg-background/40 rounded-xl px-4 py-3 border border-surface-border/50 flex items-center gap-3"
              >
                <Icon className={`w-4 h-4 shrink-0 ${stat.color}`} />
                <div>
                  <p className="text-base font-semibold text-text-primary leading-none">
                    {stat.value}
                  </p>
                  <p className="text-[11px] text-text-muted mt-0.5">{stat.label}</p>
                </div>
              </div>
            );
          })}
        </div>
      </BentoTile>
    </motion.div>
  );
}
