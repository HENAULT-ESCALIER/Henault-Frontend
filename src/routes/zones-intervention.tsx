import { createFileRoute, Link, Outlet, useRouterState } from "@tanstack/react-router";
import {
  ArrowRight,
  Check,
  ChevronRight,
  Hammer,
  MapPin,
  MapPinned,
  Phone,
  Ruler,
  ShieldCheck,
  Truck,
} from "lucide-react";
import { assets, pageHead } from "@/lib/site-assets";
import { interventionZones } from "@/lib/intervention-zones";
import { CoverageMap } from "@/components/coverage-map";

const serviceSteps = [
  {
    icon: Ruler,
    title: "Un relevé chez vous",
    text: "Nous étudions les dimensions, la trémie et les contraintes de votre maison avant de dessiner votre escalier.",
  },
  {
    icon: Hammer,
    title: "Une fabrication dans notre atelier",
    text: "Votre projet est fabriqué sur mesure à Binas, avec le soin d’un savoir-faire transmis depuis 1931.",
  },
  {
    icon: Truck,
    title: "Une pose coordonnée selon votre projet",
    text: "Selon le chantier, la pose est effectuée par nos équipes ou par un professionnel indépendant intervenant pour Hénault Escalier.",
  },
];

export const Route = createFileRoute("/zones-intervention")({
  head: ({ match, matches }) => {
    // This route is the parent of /zones-intervention/$slug: let the city page
    // provide its own canonical and breadcrumb instead of duplicating them.
    const isCityPage = matches.some((item) => item.routeId === "/zones-intervention/$slug");

    return pageHead(
      "Zones d’intervention | Hénault Escalier",
      "Hénault Escalier conçoit et fabrique vos escaliers sur mesure à Binas, puis organise la pose à Blois, Orléans, Tours, Chartres et dans les villes voisines.",
      assets.hero,
      isCityPage
        ? undefined
        : {
            path: match.pathname,
            breadcrumbs: [
              { name: "Accueil", path: "/" },
              { name: "Zones d’intervention", path: "/zones-intervention" },
            ],
          },
    );
  },
  component: ZonesIntervention,
});

function ZonesIntervention() {
  const isCityPage = useRouterState({
    select: (state) => state.matches.some((match) => match.routeId === "/zones-intervention/$slug"),
  });

  if (isCityPage) return <Outlet />;

  return (
    <main className="intervention-page">
      <nav className="stair-breadcrumb intervention-breadcrumb" aria-label="Fil d’Ariane">
        <Link to="/">Accueil</Link>
        <ChevronRight size={15} aria-hidden="true" />
        <span aria-current="page">Zones d’intervention</span>
      </nav>

      <section className="intervention-hero" aria-labelledby="intervention-title">
        <div className="intervention-hero-copy">
          <p className="eyebrow">Proximité · Fabrication locale · Pose maîtrisée</p>
          <h1 id="intervention-title">Votre escalier sur mesure, près de chez vous</h1>
          <p className="intervention-lede">
            Depuis notre atelier de Binas, nous accompagnons vos projets d’escalier dans le
            Loir-et-Cher, le Loiret, l’Indre-et-Loire, l’Eure-et-Loir et jusqu’aux Yvelines.
          </p>
          <div className="intervention-actions">
            <Link className="site-cta-btn" to="/contact">
              Parlons de votre projet <ArrowRight size={17} aria-hidden="true" />
            </Link>
            <a className="hero-tel-btn" href="tel:+33254824489">
              <Phone size={16} aria-hidden="true" /> 02 54 82 44 89
            </a>
          </div>
          <div className="intervention-proof" aria-label="Les engagements Hénault Escalier">
            <span>
              <Check size={16} aria-hidden="true" /> Atelier à Binas
            </span>
            <span>
              <Check size={16} aria-hidden="true" /> Pose organisée selon votre chantier
            </span>
          </div>
        </div>
        <figure className="intervention-hero-photo">
          <img
            src={assets.hero}
            alt="Escalier sur mesure fabriqué par Hénault Escalier"
            loading="eager"
            fetchPriority="high"
            decoding="async"
          />
          <figcaption>
            <MapPin size={16} aria-hidden="true" /> Chantier de Romorantin (41)
          </figcaption>
        </figure>
      </section>

      <section className="intervention-service" aria-labelledby="service-heading">
        <div className="intervention-section-heading">
          <p className="eyebrow">Un accompagnement de proximité</p>
          <h2 id="service-heading">Du premier rendez-vous à la pose, nous sommes à vos côtés</h2>
        </div>
        <div className="intervention-service-layout">
          <figure className="intervention-video-card">
            <img
              src={assets.client.block2}
              alt="Fabrication d’un escalier sur mesure dans l’atelier Hénault"
              loading="lazy"
              decoding="async"
            />
            <figcaption>
              <span className="intervention-play-mark">
                <Hammer size={22} aria-hidden="true" />
              </span>
              <span>Un savoir-faire artisanal, de l’atelier à votre maison</span>
            </figcaption>
          </figure>
          <div className="intervention-step-list">
            {serviceSteps.map(({ icon: Icon, title, text }) => (
              <article className="intervention-step" key={title}>
                <span className="intervention-step-icon">
                  <Icon size={22} aria-hidden="true" />
                </span>
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="intervention-story" aria-labelledby="intervention-story-heading">
        <img
          className="intervention-story-photo"
          src={assets.atelier.fabrication}
          alt="Travail du bois dans l’atelier de fabrication Hénault Escalier"
          loading="lazy"
          decoding="async"
        />
        <div className="intervention-story-copy">
          <p className="eyebrow">Un interlocuteur unique</p>
          <h2 id="intervention-story-heading">Un projet bien pensé, jusque dans les détails</h2>
          <p>
            Chaque maison est différente. Nos déplacements nous permettent de prendre en compte
            votre espace, vos envies et les contraintes techniques avant de concevoir un escalier
            qui s’intègre naturellement à votre intérieur.
          </p>
          <ul>
            <li>
              <Check size={17} aria-hidden="true" /> Étude et prise de cotes à domicile
            </li>
            <li>
              <Check size={17} aria-hidden="true" /> Fabrication sur mesure dans notre atelier
            </li>
            <li>
              <Check size={17} aria-hidden="true" /> Livraison et pose coordonnées selon votre
              projet
            </li>
          </ul>
          <Link className="text-link" to="/qui-sommes-nous">
            Découvrez notre entreprise <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section className="intervention-highlight" aria-labelledby="highlight-heading">
        <div className="intervention-highlight-inner">
          <span className="intervention-highlight-icon">
            <ShieldCheck size={30} aria-hidden="true" />
          </span>
          <div>
            <p className="eyebrow">Le même niveau d’exigence, partout</p>
            <h2 id="highlight-heading">Une équipe locale, un suivi de votre projet de A à Z</h2>
            <p>
              Notre atelier est basé à Binas et nous coordonnons la pose, réalisée par nos équipes
              ou par un professionnel indépendant selon le chantier. Vous gardez le même
              interlocuteur tout au long de votre projet.
            </p>
          </div>
          <Link className="site-cta-btn" to="/contact">
            Demander un devis <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section className="intervention-coverage" aria-labelledby="coverage-heading">
        <div className="intervention-coverage-copy">
          <p className="eyebrow">Centre-Val de Loire & alentours</p>
          <h2 id="coverage-heading">Nos secteurs d’intervention</h2>
          <p>
            Nous nous déplaçons pour étudier, livrer et poser votre escalier dans dix secteurs
            autour de notre atelier. Vous ne voyez pas votre commune ? Contactez-nous, nous
            étudierons votre demande.
          </p>
          <div className="coverage-stat">
            <MapPinned size={29} aria-hidden="true" />
            <span>
              <strong>10</strong>
              <small>secteurs desservis</small>
            </span>
          </div>
        </div>
        <div className="intervention-coverage-panel">
          <div className="coverage-panel-heading">
            <span>
              <MapPin size={16} aria-hidden="true" /> Zone d’intervention
            </span>
            <strong>Romorantin-Lanthenay</strong>
          </div>
          <CoverageMap />
        </div>
        <ul className="intervention-city-list" aria-label="Villes desservies">
          {interventionZones.map(({ name, department, note, slug }) => (
            <li key={slug}>
              <Link
                className="intervention-city-link"
                to="/zones-intervention/$slug"
                params={{ slug }}
                aria-label={`Voir la zone d’intervention de ${name}`}
              >
                <MapPin size={15} aria-hidden="true" />
                <span className="intervention-city-links">
                  <span className="intervention-city-main">
                    <strong>{name}</strong>
                    {note ? ` · ${note}` : ` · ${department}`}
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="intervention-final-cta" aria-labelledby="final-cta-heading">
        <div>
          <p className="eyebrow">Votre projet commence ici</p>
          <h2 id="final-cta-heading">Vous habitez dans notre secteur ?</h2>
          <p>Parlez-nous de votre maison et imaginons ensemble l’escalier qui vous ressemble.</p>
        </div>
        <Link className="site-cta-btn" to="/contact">
          Contactez notre équipe <ArrowRight size={17} aria-hidden="true" />
        </Link>
      </section>
    </main>
  );
}
