import { createStart, createCsrfMiddleware, createMiddleware } from "@tanstack/react-start";

import { renderErrorPage } from "./lib/error-page";

const errorMiddleware = createMiddleware().server(async ({ next }) => {
  try {
    return await next();
  } catch (error) {
    if (error != null && typeof error === "object" && "statusCode" in error) {
      throw error;
    }
    console.error(error);
    return new Response(renderErrorPage(), {
      status: 500,
      headers: { "content-type": "text/html; charset=utf-8" },
    });
  }
});

// Start installs this automatically when src/start.ts is absent; defining the
// file opts out, so re-add it explicitly to keep server functions protected
// from cross-site requests.
const csrfMiddleware = createCsrfMiddleware({
  filter: (ctx) => ctx.handlerType === "serverFn",
});

// The previous WordPress site exposed trailing-slash URLs (/contact/, /nos-creations/…)
// and a Yoast sitemap index. Redirect both permanently to the new canonical URLs.
const legacyUrlMiddleware = createMiddleware().server(async ({ request, next }) => {
  const url = new URL(request.url);

  if (url.pathname === "/sitemap_index.xml" || url.pathname === "/wp-sitemap.xml") {
    return Response.redirect(new URL("/sitemap.xml", url), 301);
  }

  if (url.pathname !== "/" && url.pathname.endsWith("/")) {
    url.pathname = url.pathname.replace(/\/+$/, "");
    return Response.redirect(url, 301);
  }

  return next();
});

export const startInstance = createStart(() => ({
  requestMiddleware: [errorMiddleware, legacyUrlMiddleware, csrfMiddleware],
}));
