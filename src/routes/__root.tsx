import { Outlet, Link, createRootRoute, HeadContent, Scripts } from "@tanstack/react-router";

import appCss from "../styles.css?url";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { AuthProvider } from "@/hooks/useAuth";
import { Toaster } from "@/components/ui/sonner";
import { CAFE } from "@/lib/cafe";

function NotFoundComponent() {
  return (
    <>
      <Navbar />
      <div className="flex min-h-[70vh] items-center justify-center px-4">
        <div className="max-w-md text-center">
          <h1 className="font-serif text-7xl">404</h1>
          <h2 className="mt-4 text-xl">Page not found</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            The page you're looking for doesn't exist or has been moved.
          </p>
          <div className="mt-6">
            <Link
              to="/"
              className="inline-flex items-center justify-center rounded-full bg-primary px-5 py-2.5 text-sm font-medium tracking-wide text-primary-foreground transition-opacity hover:opacity-90"
            >
              Go home
            </Link>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: `${CAFE.name} · ${CAFE.tagline}` },
      {
        name: "description",
        content: `${CAFE.name} — specialty coffee, fresh pastries, and slow brunches in ${CAFE.address.city}. Order now or book a table.`,
      },
      { name: "author", content: CAFE.name },
      { property: "og:title", content: `${CAFE.name} · ${CAFE.tagline}` },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "Lovable App" },
      { property: "og:title", content: "Lovable App" },
      { name: "twitter:title", content: "Lovable App" },
      {
        name: "description",
        content:
          "Crafted Solutions Studio builds modern, production-ready web applications for clients.",
      },
      {
        property: "og:description",
        content:
          "Crafted Solutions Studio builds modern, production-ready web applications for clients.",
      },
      {
        name: "twitter:description",
        content:
          "Crafted Solutions Studio builds modern, production-ready web applications for clients.",
      },
      {
        property: "og:image",
        content:
          "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/7ed54ef9-5eaf-4f59-b455-518eefa450dd/id-preview-e76fd2a1--e6e8d38f-8899-474d-a977-866818935774.lovable.app-1777270803055.png",
      },
      {
        name: "twitter:image",
        content:
          "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/7ed54ef9-5eaf-4f59-b455-518eefa450dd/id-preview-e76fd2a1--e6e8d38f-8899-474d-a977-866818935774.lovable.app-1777270803055.png",
      },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600&display=swap",
      },
      { rel: "stylesheet", href: appCss },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  return (
    <AuthProvider>
      <Navbar />
      <main>
        <Outlet />
      </main>
      <Footer />
      <Toaster richColors position="top-center" />
    </AuthProvider>
  );
}
