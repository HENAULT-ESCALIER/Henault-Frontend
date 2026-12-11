import { Link, useRouter } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Check, ChevronRight, MapPin, Phone } from "lucide-react";
import type { InterventionZone } from "@/lib/intervention-zones";
import { LocationMap } from "@/components/location-map";

export function InterventionZonePage({ zone }: { zone: InterventionZone }) {
  const router = useRouter();

  function goBack() {
    if (window.history.length > 1) {
      router.history.back();
    } else {
      void router.navigate({ to: "/zones-intervention" });
    }
  }

  return (
    <main className="intervention-map-page">
      <nav className="stair-breadcrumb intervention-breadcrumb" aria-label="Fil d’Ariane">
        <Link to="/">Accueil</Link>
        <ChevronRight size={15} aria-hidden="true" />
        <Link to="/zones-intervention">Zones d’intervention</Link>
        <ChevronRight size={15} aria-hidden="true" />
        <span aria-current="page">{zone.name}</span>
      </nav>

      <div className="intervention-map-header">
        <button type="button" className="intervention-back-btn" onClick={goBack}>
          <ArrowLeft size={16} aria-hidden="true" /> Retour
        </button>
        <h1>
          <MapPin size={24} aria-hidden="true" /> Escaliers sur mesure à {zone.name}
        </h1>
      </div>

      <div className="intervention-map-frame">
        <LocationMap lat={zone.lat} lng={zone.lng} label={zone.name} />
      </div>

      <section className="intervention-zone-content" aria-labelledby="zone-content-title">
        <h2 id="zone-content-title">
          Votre escalier sur mesure à {zone.name} ({zone.department})
        </h2>
        <p>
          Hénault Escalier conçoit et fabrique dans son atelier de Binas des escaliers sur mesure en
          bois, métal et verre pour {zone.name}. Un interlocuteur unique vous accompagne de la prise
          de mesures à domicile jusqu’à la pose, effectuée selon le chantier par nos équipes ou par
          un professionnel indépendant intervenant pour Hénault Escalier.
        </p>
        <ul>
          <li>
            <Check size={17} aria-hidden="true" /> Étude et prise de cotes à domicile à {zone.name}
          </li>
          <li>
            <Check size={17} aria-hidden="true" /> Fabrication artisanale dans notre atelier de
            Binas
          </li>
          <li>
            <Check size={17} aria-hidden="true" /> Devis gratuit et sans engagement
          </li>
        </ul>
        <div className="intervention-actions">
          <Link className="site-cta-btn" to="/simulation/$slug" params={{ slug: zone.slug }}>
            Simuler mon devis à {zone.name} <ArrowRight size={17} aria-hidden="true" />
          </Link>
          <a className="hero-tel-btn" href="tel:+33254824489">
            <Phone size={16} aria-hidden="true" /> 02 54 82 44 89
          </a>
        </div>
        <p className="intervention-zone-more">
          Découvrez aussi nos{" "}
          <Link to="/nos-escaliers">différents types d’escaliers sur mesure</Link> ou{" "}
          <Link to="/contact">contactez notre équipe</Link> pour parler de votre projet.
        </p>
      </section>
    </main>
  );
}
