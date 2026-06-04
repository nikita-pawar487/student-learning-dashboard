import { Suspense } from "react";
import { createServerClient } from "@/lib/supabase";
import type { Course } from "@/types";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { DashboardGrid } from "@/components/dashboard/DashboardGrid";
import { CoursesSection } from "@/components/dashboard/CoursesSection";
import { CoursesSkeleton } from "@/components/ui/Skeletons";

/**
 * Root page — Server Component.
 * Fetches courses from Supabase and streams them into the dashboard.
 */
export default async function DashboardPage() {
  return (
    <DashboardShell>
      <DashboardGrid>
        <Suspense fallback={<CoursesSkeleton />}>
          <CoursesDataFetcher />
        </Suspense>
      </DashboardGrid>
    </DashboardShell>
  );
}

/**
 * Isolated async Server Component so Suspense boundary works correctly.
 * Supabase fetch happens here; error is caught and surfaced gracefully.
 */
async function CoursesDataFetcher() {
  let courses: Course[] = [];
  let error: string | null = null;

  try {
    const supabase = createServerClient();
    console.log(process.env.NEXT_PUBLIC_SUPABASE_URL);
    const { data, error: dbError } = await supabase
      .from("courses")
      .select("id, title, progress, icon_name, created_at")
      .order("created_at", { ascending: true });

    if (dbError) throw new Error(dbError.message);
    courses = data ?? [];
  } catch (err) {
    error =
      err instanceof Error
        ? err.message
        : "An unexpected error occurred while fetching courses.";
  }
  console.log("COURSES:", courses);
  return <CoursesSection courses={courses} error={error} />;
}
