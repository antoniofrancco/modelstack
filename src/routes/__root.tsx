import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import eclipseAsset from "../assets/eclipse-background.webp.asset.json";
import { reportLovableError } from "../lib/lovable-error-reporting";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    // Replace these placeholders with the app's name and description when first building the app.
    // Each content route, / included, must still set its own head(). Never add og:image or
    // twitter:image here: every page without its own would inherit the root's preview image.
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Pulse Coding — Black Coding" },
      { name: "description", content: "Créditos e assinaturas com até 70% OFF na Black Coding." },
      { name: "author", content: "Lovable" },
      { property: "og:title", content: "Pulse Coding — Black Coding" },
      { property: "og:description", content: "Créditos e assinaturas com até 70% OFF na Black Coding." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:site", content: "@Lovable" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Archivo+Black&family=Manrope:wght@400;600;800&display=swap" },
      { rel: "icon", href: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAwCAAAAAByaaZbAAACjUlEQVR42u1VPW8TQRR883bPCThOnA++nSYpohQIChIKoET8BkRHRUVBwy/gD1DQUCJRQoEoUkRQISQCUmiiIATBUkiQHbCTXOy7291HYey7852jiBb2utXMzb6382aJ/sGFw7flKAQQ4c++kPRzdBYOAgAQCYmI9MnoDBwAMxggcc6Jk7QI+vEMVoq10spZa4x1znV08gggMCvFQ6MT5WG7uxe2giCy1jkXi+gUnqE0ijNzlclyuUTV9+s7TT+IjCAmIP1/pbzpWbX9vWmHTl24can6Yq3W2A+Ndb1DJQlg5uIsPu90d87fv/r8dbXmB8bZroZK4KFQqmyut8AEgJm3n/l3UQtDm+iUSjWoOPmlCXTkRYR55dO91nYrsHGbVEKAvfHNAImmi3hru3c26gdhXINKVlBqpPBE5PTK5YXVZtv2roJjASpELfS7zdGDc/PFAgNIE4gIvJ91p+OPbxdGPEa3oQkCG5Nr9KVKyVNdgZRCHp6EVjGmuHdfMQFi8wn19giIsjVIzngREVEYKs5TGIQnD5HEDjoCYcLbF5cliEhuIDDmqGGskxyFXALkWm3P2F6FKUJehNjpKx98Ew8pJ3okOkvQcjtYPYjiueakDVSGoaPFmy+3/IRbOdEjmGMqnQranHn47s3PtrEupwYiCcsFiSmsTeVJ/emWH8XuTowoEcG5Sd0mAgMAibv+6MfjaqMVJXIGfannTR3/tdMxlXfx1uKrpa3ddmRcbmoQCGCMnR2jyBamZuZPfF3e2PMDYxP4nOQjHj19cmp82Na+1dtBYIyzA6OycypFBKWZmZwxrpOtA98HEIGJwQQIiRMRRyKHPSjofR1H9o/JoBdo4FQd/sYJ/V9/tX4Do69FHWV3sN0AAAAASUVORK5CYII=", type: "image/png" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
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
  const { queryClient } = Route.useRouteContext();
  return (
    <QueryClientProvider client={queryClient}>
      <div className="eclipse-backdrop" aria-hidden="true">
        <div className="eclipse-backdrop-motion">
          <img src={eclipseAsset.url} alt="" className="eclipse-backdrop-image" fetchPriority="high" />
        </div>
      </div>
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <Outlet />
    </QueryClientProvider>
  );
}
