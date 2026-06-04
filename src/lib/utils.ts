import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import type { ActivityDay } from "@/types";

/** Tailwind class merger utility */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Generates mock activity data for the contribution graph.
 * In a real app this would come from Supabase.
 */
export function generateActivityData(weeks = 20): ActivityDay[] {
  const days: ActivityDay[] = [];
  const now = new Date();

  for (let i = weeks * 7 - 1; i >= 0; i--) {
    const date = new Date(now);
    date.setDate(date.getDate() - i);

    // Weighted random: more likely to have recent activity
    const recencyWeight = 1 - i / (weeks * 7);
    const rand = Math.random();
    let count = 0;
    if (rand < recencyWeight * 0.6) count = Math.floor(Math.random() * 4) + 1;

    days.push({
      date: date.toISOString().split("T")[0],
      count,
    });
  }
  return days;
}

/** Maps 0–4 activity count to Tailwind color classes */
export function activityColor(count: number): string {
  const map: Record<number, string> = {
    0: "bg-surface-border",
    1: "bg-accent-cyan/20",
    2: "bg-accent-cyan/40",
    3: "bg-accent-cyan/70",
    4: "bg-accent-cyan",
  };
  return map[Math.min(count, 4)] ?? map[0];
}
