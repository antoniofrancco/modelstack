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
      { rel: "icon", href: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAwCAYAAABXAvmHAAAFfElEQVR42u2ZS2wbVRSGz52XPeOx867jpIGkQmkxBZWSiC66iFBViQWpRImLxKYL1BVSt8DGNQKxqlB2WGIVEFKcVpWycBctFJUmopURUZqH+9QgP2jid2bsmbkzdy4LWrZ14ke78L+eOfd+555zdM69AB111FFHL1KolbbD4TAaGhpis9ksAgAHAJxIJEIBgL6sAGh2dlYIBAJuv98vOY7TJYqiByywKaE1FatVjLGey+V0RVFwJBJxXhYANDc3JwWDwRFZlA+6Pe43eZYdYxguQBF1A0DZNM28ZVoZbOO/dV1XNE1Tcrlcfn19vdYISMMAc3NznsnJyUmvx3NS9HjGeZ53cxzHMAwjIIRkBKgfEOxzHMdr27aJTZw2dOORrut/lXfKvxUKhdVyuZwPhULWXkKrIYDbt2+/MTg4eNzr9Qo8zydlWU4CwDZCyHz2DaVUAoBhADjmECcEQE8yDCvsqDtFTdNW1Ip6uVQpXUulUulQKKS3JfMTiQSfTCaPp9PpDzRNG9zNv5TSCULIFUoprdVq9tbW1uajBw++unPnzsHZ2VlXyze/vLwsbmxsHFMUZawRO7Ztf0oIqWCMaT6Xv/fw4cPwrVu3DkajUX43drjdfHz//n2XaZqjjuOsjY6Oao0AcBz3g2VZjxmGmfd6va85jvMRJTTrvO4UKaV5hFBd+cDUu+CNGze4YrE45HK5Hh8+fFhrxmnyPP8rpfRjgedqPp933CNLp7rl7uDVq1eFem3UDUAI6eM4bmt8fNxsZkjyPP8LIeRzl9styB7PMW+P9z1RFHvqLTB1ASwuLkosy5oTExO1VuQVy/PfE4tck2S5z+PxvOv3+8ei0SjXLABkGIZ7amqq0rKeAyGCbRxBCNlut/uQW3C/NTIyIjYFIBaL8dVqtVZvUu1VoiguU0pvugRhvyS5g/39/V1NASiVStzZs2dNaLGeOuhnweViWY4fEQSha2Zmhm0IgFKKkskkbbX3/88Flr1p27bBcdwwz/O9J06cYBoCuHDhAvL5fFYb2/sUApRiWdbP8/yAYRiNAWxsbDzr49sznCBkAIIMwzISQsgzNjbWWAgFg0H6dABpp1QEwPAMQxpO4kgk8gJGRMQBQthyHKspVaidopQiSp0BSmgREVIoFApOowDtDp9uCrDfduwnxLLyiqLYjQPMtPWUgpTSfZZpKUVNq9RTQJ67uRmYadvuHdueJoRYpmXeMwxDq2dWfi5AMBhE4XCYa0P8ex2AGdu213RdX1UURWtaYYhGo1KrATDGn5mmSba2tr5LJBKvNLOdpk+bOrmF3h9mGOZL0zA3VFX9HWOca3YBQfF4fCCRSPDN3nyMxlhik8uGYdSy2ew3S0tLr+7mtqTeCkNTqVQZAAKxWIxtJsBp5/TXxCGnVFWd397evrS2tpZtWfleWVnxJFdXD1FK+SaEDWNZ5FuMsV3I56/cvXt3anFxseW5BolEoiuZTE6m0+m+vdqoVqv7CSGXTNM0crnc/Obm5lQ8Hvft5aIN7RFC6unpeUeWZQIAq36/X6vT615CyCcA8IVpmsJOeeenXCE3ryjKxvT0tA7tvFoMh8PMmTNnjvh8viOiKFYFQdiUZVkBAPXZAEQpRQDQbVnWIYTQ+5TSDy3LGqjVakuVSmUhk8n8sbKykj1//vyeJ76GL3fj8R99Bw5MTkqS9LbL5QoIgiCyLOuwLCshivoppcMUqIwtXNF1fb1arV7b3t7+M5/PZzHGtVAoRBoqj83KjYsXL4pHjx7t6+7uHpIkaYBlWR9DGQ4TbGKMi6qqPimVSvlMJrNz/fp1c2FhgTRj3aa/0IQBmH/OnWMDgQDq7e1FAADFYpHAf68zbZvuOuqoo446qkv/An6YveY3cRIgAAAAAElFTkSuQmCC", type: "image/png" },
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
