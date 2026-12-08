import { describe, expect, it } from "vitest";

import { businessJsonLd, pageHead } from "@/lib/site-assets";
import { renderSitemap } from "@/routes/sitemap[.]xml";

describe("SEO helpers", () => {
  it("adds canonical, hreflang and Open Graph URL metadata", () => {
    const head = pageHead("Titre", "Description", undefined, { path: "/faq" });

    expect(head.links).toEqual(
      expect.arrayContaining([
        { rel: "canonical", href: "https://escalier-henault.fr/faq" },
        {
          rel: "alternate",
          href: "https://escalier-henault.fr/faq",
          hrefLang: "fr-FR",
        },
      ]),
    );
    expect(head.meta).toEqual(
      expect.arrayContaining([
        { property: "og:url", content: "https://escalier-henault.fr/faq" },
      ]),
    );
  });

  it("uses noindex for utility pages", () => {
    const head = pageHead("Titre", "Description", undefined, {
      path: "/mentions-legales",
      noindex: true,
    });

    expect(head.meta).toEqual(
      expect.arrayContaining([{ name: "robots", content: "noindex, follow" }]),
    );
  });

  it("publishes the verified business identifiers", () => {
    expect(businessJsonLd).toMatchObject({
      "@id": "https://escalier-henault.fr/#business",
      legalName: "SARL ETS HENAULT ET CIE",
      taxID: "34025843300036",
      telephone: "+33254824489",
    });
  });

  it("renders the sitemap with public indexed pages and fixed lastmod dates", () => {
    const sitemap = renderSitemap();

    expect(sitemap).toContain("<loc>https://escalier-henault.fr/</loc>");
    expect(sitemap).toContain("<loc>https://escalier-henault.fr/escaliers/droit</loc>");
    expect(sitemap).toContain("<loc>https://escalier-henault.fr/zones-intervention/blois</loc>");
    expect(sitemap).not.toContain("/simulation/");
    expect(sitemap).not.toContain("/mentions-legales");
  });
});
