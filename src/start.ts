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

const productionHost = "escalier-henault.fr";
const wwwHost = `www.${productionHost}`;
const productionOrigin = `https://${productionHost}`;

function requestHost(request: Request): string {
  const url = new URL(request.url);
  const rawHost =
    request.headers.get("x-forwarded-host") ?? request.headers.get("host") ?? url.host;
  return (rawHost.split(",")[0] ?? rawHost).trim().split(":")[0]?.toLowerCase() ?? "";
}

/** Legacy redirects must land on the canonical HTTPS production domain. */
function publicOrigin(request: Request): string {
  const url = new URL(request.url);
  const host = requestHost(request);
  if (host === productionHost || host === wwwHost) {
    return productionOrigin;
  }
  const forwardedProto = request.headers.get("x-forwarded-proto")?.split(",")[0]?.trim();
  const protocol =
    forwardedProto === "https" || forwardedProto === "http" ? `${forwardedProto}:` : url.protocol;
  return `${protocol}//${host || url.host}`;
}

// Keep search engines on the production domain only:
// - www redirects permanently to the apex domain;
// - every other host (Vercel preproduction, staging, review apps) is noindexed.
const hostMiddleware = createMiddleware().server(async ({ request, next }) => {
  const url = new URL(request.url);
  const host = requestHost(request);

  if (host === wwwHost) {
    url.hostname = productionHost;
    url.protocol = "https:";
    return Response.redirect(url, 301);
  }

  const result = await next();

  const isLocal = host === "localhost" || host === "127.0.0.1" || host.endsWith(".local");
  if (host && host !== productionHost && !isLocal) {
    const headers = new Headers(result.response.headers);
    headers.set("X-Robots-Tag", "noindex, nofollow");
    return {
      ...result,
      response: new Response(result.response.body, {
        status: result.response.status,
        statusText: result.response.statusText,
        headers,
      }),
    };
  }

  return result;
});

// The previous WordPress site exposed trailing-slash URLs (/contact/, /nos-creations/…)
// and a Yoast sitemap index. Redirect both permanently to the new canonical URLs.
const legacyUrlMiddleware = createMiddleware().server(async ({ request, next }) => {
  const url = new URL(request.url);
  const origin = publicOrigin(request);

  if (url.pathname === "/sitemap_index.xml" || url.pathname === "/wp-sitemap.xml") {
    return Response.redirect(`${origin}/sitemap.xml`, 301);
  }

  if (url.pathname !== "/" && url.pathname.endsWith("/")) {
    const path = url.pathname.replace(/\/+$/, "");
    return Response.redirect(`${origin}${path}${url.search}`, 301);
  }

  return next();
});

export const startInstance = createStart(() => ({
  requestMiddleware: [errorMiddleware, legacyUrlMiddleware, hostMiddleware, csrfMiddleware],
}));
