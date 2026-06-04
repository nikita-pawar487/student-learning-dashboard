"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard,
  BookOpen,
  BarChart3,
  Trophy,
  Settings,
  ChevronLeft,
  ChevronRight,
  Zap,
  User,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { NavItem } from "@/types";

const NAV_ITEMS: NavItem[] = [
  { id: "dashboard", label: "Dashboard", icon: "LayoutDashboard", href: "/" },
  { id: "courses", label: "My Courses", icon: "BookOpen", href: "/courses" },
  { id: "progress", label: "Progress", icon: "BarChart3", href: "/progress" },
  { id: "achievements", label: "Achievements", icon: "Trophy", href: "/achievements" },
  { id: "settings", label: "Settings", icon: "Settings", href: "/settings" },
];

const ICON_MAP: Record<string, React.ElementType> = {
  LayoutDashboard,
  BookOpen,
  BarChart3,
  Trophy,
  Settings,
};

interface SidebarProps {
  className?: string;
}

export function Sidebar({ className }: SidebarProps) {
  const [collapsed, setCollapsed] = useState(false);
  const [activeId, setActiveId] = useState("dashboard");

  return (
    <motion.nav
      animate={{ width: collapsed ? 72 : 220 }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
      className={cn(
        "relative flex flex-col h-full bg-surface border-r border-surface-border",
        "overflow-hidden shrink-0",
        className
      )}
      aria-label="Main navigation"
    >
      {/* Logo */}
      <div className="flex items-center gap-3 px-4 py-5 border-b border-surface-border">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent-cyan to-accent-blue flex items-center justify-center shrink-0">
          <Zap className="w-4 h-4 text-background" />
        </div>
        <AnimatePresence>
          {!collapsed && (
            <motion.span
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -8 }}
              transition={{ duration: 0.18 }}
              className="font-semibold text-text-primary text-sm tracking-wide whitespace-nowrap"
            >
              LearnOS
            </motion.span>
          )}
        </AnimatePresence>
      </div>

      {/* Nav Items */}
      <ul className="flex flex-col gap-1 p-2 flex-1 mt-2">
        {NAV_ITEMS.map((item) => {
          const Icon = ICON_MAP[item.icon];
          const isActive = activeId === item.id;

          return (
            <li key={item.id} className="relative">
              {/* Active background pill using layoutId for smooth transition */}
              {isActive && (
                <motion.div
                  layoutId="nav-active-pill"
                  className="absolute inset-0 rounded-lg bg-accent-blue/15 border border-accent-blue/20"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}

              <button
                onClick={() => setActiveId(item.id)}
                className={cn(
                  "relative flex items-center gap-3 w-full px-3 py-2.5 rounded-lg",
                  "text-sm transition-colors duration-150 focus-ring",
                  isActive
                    ? "text-accent-blue"
                    : "text-text-secondary hover:text-text-primary"
                )}
                title={collapsed ? item.label : undefined}
              >
                <Icon className="w-4.5 h-4.5 shrink-0" size={18} />
                <AnimatePresence>
                  {!collapsed && (
                    <motion.span
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -8 }}
                      transition={{ duration: 0.15 }}
                      className="whitespace-nowrap"
                    >
                      {item.label}
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>
            </li>
          );
        })}
      </ul>

      {/* User Profile */}
      <div className="p-2 border-t border-surface-border">
        <div className="flex items-center gap-3 px-3 py-2.5">
          <div className="w-7 h-7 rounded-full bg-gradient-to-br from-accent-violet to-accent-blue flex items-center justify-center shrink-0">
            <User className="w-3.5 h-3.5 text-white" />
          </div>
          <AnimatePresence>
            {!collapsed && (
              <motion.div
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -8 }}
                transition={{ duration: 0.15 }}
                className="min-w-0"
              >
                <p className="text-xs font-medium text-text-primary truncate">Alex Chen</p>
                <p className="text-xs text-text-muted truncate">Pro Plan</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Collapse Toggle */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className={cn(
          "absolute top-5 -right-3 w-6 h-6 rounded-full",
          "bg-surface-hover border border-surface-border",
          "flex items-center justify-center",
          "text-text-muted hover:text-text-primary transition-colors",
          "focus-ring z-10"
        )}
        aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
      >
        {collapsed ? (
          <ChevronRight className="w-3 h-3" />
        ) : (
          <ChevronLeft className="w-3 h-3" />
        )}
      </button>
    </motion.nav>
  );
}

/* ─── Mobile Bottom Navigation ─────────────────────────────────────────── */
export function BottomNav() {
  const [activeId, setActiveId] = useState("dashboard");

  const mobileItems = NAV_ITEMS.slice(0, 4);

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-50 bg-surface/95 backdrop-blur-md border-t border-surface-border md:hidden"
      aria-label="Mobile navigation"
    >
      <ul className="flex items-center justify-around px-2 py-2">
        {mobileItems.map((item) => {
          const Icon = ICON_MAP[item.icon];
          const isActive = activeId === item.id;

          return (
            <li key={item.id}>
              <button
                onClick={() => setActiveId(item.id)}
                className={cn(
                  "flex flex-col items-center gap-1 px-3 py-1.5 rounded-lg",
                  "transition-colors duration-150",
                  isActive ? "text-accent-cyan" : "text-text-muted"
                )}
              >
                <Icon size={20} />
                <span className="text-[10px] font-medium">{item.label}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
