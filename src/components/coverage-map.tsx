import { useEffect, useRef } from "react";
import "leaflet/dist/leaflet.css";
import { interventionZones } from "@/lib/intervention-zones";
import { ExternalContentNotice } from "@/components/privacy-consent";
import { usePrivacyConsent } from "@/hooks/use-privacy-consent";

export function CoverageMap() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { externalContentAllowed } = usePrivacyConsent();

  useEffect(() => {
    if (!externalContentAllowed) return;
    const container = containerRef.current;
    if (!container) return;

    let map: { remove: () => void } | undefined;
    let cleanupMediaQueryListener: (() => void) | undefined;
    let cancelled = false;

    void import("leaflet").then((L) => {
      if (cancelled) return;

      const instance = L.map(container, { scrollWheelZoom: false });
      map = instance;

      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 18,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      }).addTo(instance);

      const mobileQuery = window.matchMedia("(max-width: 600px)");
      const markers = interventionZones.map((zone) => {
        const marker = L.circleMarker([zone.lat, zone.lng], {
          radius: 8,
          color: "#ffffff",
          weight: 2,
          fillColor: "#dc2626",
          fillOpacity: 1,
        }).addTo(instance);

        marker.on("click", () => {
          if (mobileQuery.matches) {
            if (openMarker && openMarker !== marker) {
              openMarker.closeTooltip();
            }
            marker.openTooltip();
            openMarker = marker;
          }
        });

        return { marker, name: zone.name };
      });

      let openMarker: (typeof markers)[number]["marker"] | undefined;
      const updateTooltips = () => {
        openMarker?.closeTooltip();
        openMarker = undefined;
        for (const { marker, name } of markers) {
          marker.unbindTooltip();
          marker.bindTooltip(name, {
            permanent: !mobileQuery.matches,
            direction: mobileQuery.matches ? "top" : "right",
            offset: mobileQuery.matches ? [-8, -8] : [10, 0],
            className: "coverage-map-label",
          });
        }
      };

      updateTooltips();
      mobileQuery.addEventListener("change", updateTooltips);
      cleanupMediaQueryListener = () => mobileQuery.removeEventListener("change", updateTooltips);

      instance.fitBounds(L.latLngBounds(interventionZones.map((zone) => [zone.lat, zone.lng])), {
        padding: [24, 24],
      });
    });

    return () => {
      cancelled = true;
      cleanupMediaQueryListener?.();
      map?.remove();
    };
  }, [externalContentAllowed]);

  return (
    <div className="coverage-map" role="region" aria-label="Carte des 10 secteurs d’intervention">
      {externalContentAllowed ? (
        <div ref={containerRef} className="coverage-map-canvas" />
      ) : (
        <ExternalContentNotice service="la carte des secteurs" />
      )}
    </div>
  );
}
