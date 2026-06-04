"use client";

import { motion } from "framer-motion";
import { Activity } from "lucide-react";
import { BentoTile, tileVariants } from "@/components/ui/BentoTile";
import { activityColor } from "@/lib/utils";

const activityData = Array.from({ length: 20 }, (_, i) => ({
  date: `Day ${i}`,
  count: 1,
}));

// Split into weeks of 7
function chunkIntoWeeks(days: typeof activityData) {
  const weeks: (typeof activityData)[] = [];
  for (let i = 0; i < days.length; i += 7) {
    weeks.push(days.slice(i, i + 7));
  }
  return weeks;
}

const weeks = chunkIntoWeeks(activityData);
const totalActive = activityData.filter((d) => d.count > 0).length;

export function ActivityTile() {
  return (
    
    <div>
      Activity Tile Test
    </div>
  );
}
 
