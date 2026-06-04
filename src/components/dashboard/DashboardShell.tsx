import { Sidebar, BottomNav } from "@/components/sidebar/Sidebar";

interface DashboardShellProps {
  children: React.ReactNode;
}

/**
 * Top-level layout shell.
 * Server Component — handles structural layout only.
 * Client interactivity is delegated to Sidebar (client component).
 */
export function DashboardShell({ children }: DashboardShellProps) {
  return (
    <div className="flex h-screen overflow-hidden bg-background bg-grid">
      {/* Desktop/Tablet Sidebar */}
      <aside className="hidden md:flex h-full">
        <Sidebar />
      </aside>

      {/* Main Content */}
      <main
        className="flex-1 overflow-y-auto pb-20 md:pb-0"
        id="main-content"
      >
        {children}
      </main>

      {/* Mobile Bottom Nav */}
      <BottomNav />
    </div>
  );
}
