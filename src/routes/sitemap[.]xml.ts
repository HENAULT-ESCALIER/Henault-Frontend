import { createFileRoute } from "@tanstack/react-router";

import { interventionZones } from "@/lib/intervention-zones";
import { siteUrl } from "@/lib/site-config";

type SitemapEntry = {
  path: string;
  changefreq: "daily" | "weekly" | "monthly" | "yearly";
  priority: string;
};

const staticEntries: SitemapEntry[] = [
  { path: "/", changefreq: "monthly", priority: "1.0" },
  { path: "/nos-escaliers", changefreq: "monthly", priority: "0.9" },
  { path: "/nos-creations", changefreq: "monthly", priority: "0.8" },
  { path: "/amenagements", changefreq: "monthly", priority: "0.8" },
  { path: "/qui-sommes-nous", changefreq: "yearly", priority: "0.7" },
  { path: "/zones-intervention", changefreq: "monthly", priority: "0.8" },
  { path: "/faq", changefreq: "monthly", priority: "0.6" },
  { path: "/contact", changefreq: "yearly", priority: "0.7" },
  { path: "/mentions-legales", changefreq: "yearly", priority: "0.3" },
  { path: "/politique-de-confidentialite", changefreq: "yearly", priority: "0.3" },
];

// Keep in sync with the pages declared in src/routes/escaliers.$slug.tsx.
const stairTypeSlugs = [
  "droit",
  "quart-tournant",
  "limon-central",
  "double-quart-tournant",
  "garde-corps-metal",
  "metal",
  "garde-corps-verre",
  "renovation",
];

function escapeXml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

const lastmod = new Date().toISOString().slice(0, 10);

function renderSitemap() {
  const entries: SitemapEntry[] = [
    ...staticEntries,
    ...stairTypeSlugs.map((slug) => ({
      path: `/escaliers/${slug}`,
      changefreq: "monthly" as const,
      priority: "0.8",
    })),
    ...interventionZones.map((zone) => ({
      path: `/zones-intervention/${zone.slug}`,
      changefreq: "monthly" as const,
      priority: "0.7",
    })),
  ];

  const urls = entries
    .map(
      (entry) => `  <url>
    <loc>${escapeXml(`${siteUrl}${entry.path === "/" ? "/" : entry.path}`)}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${entry.changefreq}</changefreq>
    <priority>${entry.priority}</priority>
  </url>`,
    )
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
}

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () =>
        new Response(renderSitemap(), {
          headers: {
            "Content-Type": "application/xml; charset=utf-8",
            "Cache-Control": "public, max-age=3600, s-maxage=86400",
          },
        }),
    },
  },
});
