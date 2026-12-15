import { useEffect, useRef } from "react";
import "leaflet/dist/leaflet.css";
import { ExternalContentNotice } from "@/components/privacy-consent";
import { usePrivacyConsent } from "@/hooks/use-privacy-consent";

interface LocationMapProps {
  lat: number;
  lng: number;
  label: string;
}

export function LocationMap({ lat, lng, label }: LocationMapProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { externalContentAllowed } = usePrivacyConsent();

  useEffect(() => {
    if (!externalContentAllowed) return;
    const container = containerRef.current;
    if (!container) return;

    let map: { remove: () => void } | undefined;
    let cancelled = false;

    void import("leaflet").then((L) => {
      if (cancelled) return;

      const instance = L.map(container, { scrollWheelZoom: false }).setView([lat, lng], 14);
      map = instance;

      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 18,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      }).addTo(instance);

      L.circleMarker([lat, lng], {
        radius: 8,
        color: "#ffffff",
        weight: 2,
        fillColor: "#dc2626",
        fillOpacity: 1,
      })
        .bindTooltip(label, {
          permanent: true,
          direction: "right",
          offset: [10, 0],
          className: "coverage-map-label",
        })
        .addTo(instance);
    });

    return () => {
      cancelled = true;
      map?.remove();
    };
  }, [externalContentAllowed, lat, lng, label]);

  return (
    <section className="intervention-map" aria-label={`Localisation de ${label}`}>
      {externalContentAllowed ? (
        <div
          ref={containerRef}
          className="intervention-map-canvas"
          role="region"
          aria-label={`Carte de ${label}`}
        />
      ) : (
        <ExternalContentNotice service={`la carte de ${label}`} />
      )}
    </section>
  );
}
