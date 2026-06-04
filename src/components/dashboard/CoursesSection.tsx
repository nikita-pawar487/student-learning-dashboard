"use client";

import { motion } from "framer-motion";
import { AlertCircle, BookOpen } from "lucide-react";
import { CourseCard } from "./CourseCard";
import type { Course } from "@/types";

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1, delayChildren: 0.2 },
  },
};

interface CoursesSectionProps {
  courses: Course[];
  error: string | null;
}

export function CoursesSection({ courses, error }: CoursesSectionProps) {
  if (error) {
    return (
      <div className="rounded-2xl bg-accent-rose/5 border border-accent-rose/20 p-6 flex items-start gap-4">
        <AlertCircle className="w-5 h-5 text-accent-rose shrink-0 mt-0.5" />
        <div>
          <p className="text-sm font-semibold text-accent-rose mb-1">Failed to load courses</p>
          <p className="text-xs text-text-secondary">{error}</p>
          <p className="text-xs text-text-muted mt-2">
            Check your <code className="font-mono bg-surface px-1 py-0.5 rounded">.env.local</code> Supabase credentials.
          </p>
        </div>
      </div>
    );
  }

  if (courses.length === 0) {
    return (
      <div className="rounded-2xl bg-surface border border-surface-border p-8 flex flex-col items-center justify-center text-center gap-3">
        <BookOpen className="w-8 h-8 text-text-muted" />
        <p className="text-sm text-text-secondary">No courses found.</p>
        <p className="text-xs text-text-muted">Add rows to your Supabase <code className="font-mono bg-background px-1 py-0.5 rounded">courses</code> table.</p>
      </div>
    );
  }
  console.log("RENDERING COURSES SECTION:", courses.length);
  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-sm font-semibold text-red-500 uppercase tracking-wider">
            Active Courses
        </h2>
        <span className="text-xs text-text-muted">{courses.length} enrolled</span>
      </div>
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 sm:grid-cols-2 gap-4"
      >
        {courses.map((course, i) => (
          <CourseCard key={course.id} course={course} colorIndex={i} />
        ))}
      </motion.div>
    </div>
  );
}
