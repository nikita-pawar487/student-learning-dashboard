// ─── Supabase Data Types ───────────────────────────────────────────────────

export interface Course {
  id: string;
  title: string;
  progress: number;
  icon_name: string;
  created_at: string;
}

// ─── UI / Component Types ──────────────────────────────────────────────────

export interface NavItem {
  id: string;
  label: string;
  icon: string;
  href: string;
}

export interface ActivityDay {
  date: string;
  count: number; // 0–4 intensity levels
}

export interface StreakData {
  current: number;
  longest: number;
  thisWeek: number;
}
