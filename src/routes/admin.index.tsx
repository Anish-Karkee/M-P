import { createFileRoute, redirect } from "@tanstack/react-router";

// Default /admin → /admin/menu
export const Route = createFileRoute("/admin/")({
  beforeLoad: () => {
    throw redirect({ to: "/admin/menu" });
  },
});
