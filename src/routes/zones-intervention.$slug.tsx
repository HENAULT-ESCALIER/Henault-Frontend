import { createFileRoute, notFound } from "@tanstack/react-router";
import { InterventionZonePage } from "@/components/intervention-zone-page";
import { getInterventionZone } from "@/lib/intervention-zones";
import { assets, pageHead } from "@/lib/site-assets";

export const Route = createFileRoute("/zones-intervention/$slug")({
  loader: ({ params }) => {
    const zone = getInterventionZone(params.slug);
    if (!zone) throw notFound();
    return { zone };
  },
  head: ({ params, match }) => {
    const zone = getInterventionZone(params.slug);
    return pageHead(
      zone
        ? `Escalier sur mesure à ${zone.name} | Hénault Escalier`
        : "Zone d’intervention | Hénault Escalier",
      zone
        ? `Conception et fabrication d’escaliers sur mesure à ${zone.name} (${zone.department}), avec pose organisée par Hénault Escalier selon le chantier. Étude à domicile.`
        : "Découvrez les secteurs d’intervention de Hénault Escalier.",
      assets.hero,
      {
        path: match.pathname,
        breadcrumbs: [
          { name: "Accueil", path: "/" },
          { name: "Zones d’intervention", path: "/zones-intervention" },
          ...(zone ? [{ name: zone.name, path: match.pathname }] : []),
        ],
        service: zone
          ? {
              name: `Escalier sur mesure à ${zone.name}`,
              description: `Conception et fabrication à Binas d’escaliers sur mesure à ${zone.name} (${zone.department}), avec pose organisée selon le chantier.`,
            }
          : undefined,
      },
    );
  },
  component: InterventionZoneRoute,
});

function InterventionZoneRoute() {
  const { zone } = Route.useLoaderData();
  return <InterventionZonePage zone={zone} />;
}
