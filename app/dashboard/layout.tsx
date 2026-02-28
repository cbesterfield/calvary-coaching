import { withAuth } from "@workos-inc/authkit-nextjs";
import Link from "next/link";
import { ReactNode } from "react";
import ConvexClientProvider from "@/components/providers/ConvexClientProvider";

export default async function DashboardLayout({ children }: { children: ReactNode }) {
  const { user } = await withAuth({ ensureSignedIn: true });

  return (
    <ConvexClientProvider>
      <div className="min-h-screen bg-bg-primary">
        {/* Dashboard Nav */}
        <nav className="border-b border-border px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-2 h-5 bg-accent" />
            <span className="font-display text-lg tracking-[0.15em]">CALVARY</span>
          </Link>

          <div className="flex items-center gap-6">
            <span className="text-text-muted text-sm">{user?.email}</span>
            <Link
              href="/api/auth/sign-out"
              className="text-xs font-semibold uppercase tracking-widest text-text-dim hover:text-accent transition-colors duration-200"
            >
              Sign Out
            </Link>
          </div>
        </nav>

        <main className="max-w-7xl mx-auto px-6 py-12">{children}</main>
      </div>
    </ConvexClientProvider>
  );
}
