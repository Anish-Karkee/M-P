import { createFileRoute, Link, Outlet, useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";
import { Loader2 } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { CAFE } from "@/lib/cafe";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [{ title: `Admin · ${CAFE.name}` }, { name: "robots", content: "noindex, nofollow" }],
  }),
  component: AdminLayout,
});

/**
 * Layout for all /admin/* routes.
 *
 * Why guard here: every nested route renders inside this <Outlet />,
 * so checking auth + admin role ONCE at the layout protects the whole section.
 *
 * We use a soft client-side check for nice UX (loader, redirect to /auth).
 * The hard security guarantee comes from the database: even if someone hacked
 * past this UI, RLS policies on menu_items / contact_messages would still
 * reject any non-admin write. That's defense in depth.
 */
function AdminLayout() {
  const { user, isAdmin, loading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (loading) return;
    if (!user) void navigate({ to: "/auth" });
  }, [user, loading, navigate]);

  if (loading || !user) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="mx-auto max-w-md px-6 py-32 text-center">
        <h1 className="font-serif text-3xl">Access denied</h1>
        <p className="mt-3 text-sm text-muted-foreground">
          Your account doesn't have admin access yet. Ask an existing admin to grant you the{" "}
          <code className="rounded bg-muted px-1.5 py-0.5">admin</code> role for user&nbsp;
          <code className="rounded bg-muted px-1.5 py-0.5">{user.id}</code>.
        </p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-6 py-12 md:py-16">
      <header className="mb-10">
        <p className="kicker mb-3">Admin</p>
        <h1 className="font-serif text-4xl">Dashboard</h1>
        <nav className="mt-6 flex gap-6 border-b border-border">
          <AdminTab to="/admin/menu" label="Menu" />
          <AdminTab to="/admin/messages" label="Messages" />
        </nav>
      </header>
      <Outlet />
    </div>
  );
}

function AdminTab({ to, label }: { to: "/admin/menu" | "/admin/messages"; label: string }) {
  return (
    <Link
      to={to}
      className="-mb-px border-b-2 border-transparent pb-3 text-sm text-muted-foreground transition-colors hover:text-foreground"
      activeProps={{ className: "border-primary text-foreground" }}
    >
      {label}
    </Link>
  );
}
