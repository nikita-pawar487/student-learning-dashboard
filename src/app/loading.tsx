import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { FullPageSkeleton } from "@/components/ui/Skeletons";

/**
 * Next.js route-level loading UI.
 * Shown while the page Server Component is streaming.
 */
export default function Loading() {
  return (
    <DashboardShell>
      <FullPageSkeleton />
    </DashboardShell>
  );
}
