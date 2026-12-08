import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ChevronRight, Phone } from "lucide-react";

import { faqEntries } from "@/lib/faq";
import { pageHead } from "@/lib/site-assets";

export const Route = createFileRoute("/faq")({
  head: ({ match }) =>
    pageHead(
      "FAQ - Questions fréquentes | Hénault Escalier",
      "Prix, délais, matériaux, zones d’intervention, pose et garanties : les réponses de Hénault Escalier sur vos escaliers sur mesure fabriqués à Binas.",
      undefined,
      {
        path: match.pathname,
        breadcrumbs: [
          { name: "Accueil", path: "/" },
          { name: "Questions fréquentes", path: "/faq" },
        ],
        faq: faqEntries,
      },
    ),
  component: FaqPage,
});

function FaqPage() {
  return (
    <main className="legal-page faq-page">
      <nav className="stair-breadcrumb" aria-label="Fil d’Ariane">
        <Link to="/">Accueil</Link>
        <ChevronRight size={15} aria-hidden="true" />
        <span aria-current="page">Questions fréquentes</span>
      </nav>

      <header className="legal-hero">
        <p className="eyebrow">Conseils · Devis · Fabrication</p>
        <h1>Questions fréquentes</h1>
        <p className="legal-lede">
          Prix, délais, matériaux, zones d’intervention ou garanties : voici les réponses aux
          questions que nos clients nous posent le plus souvent avant de lancer leur projet
          d’escalier sur mesure.
        </p>
      </header>

      <section className="faq-list" aria-label="Questions fréquentes">
        {faqEntries.map((item) => (
          <details className="faq-item" key={item.question}>
            <summary>
              <span>{item.question}</span>
              <span className="faq-marker" aria-hidden="true" />
            </summary>
            <div className="faq-answer">
              <p>{item.answer}</p>
            </div>
          </details>
        ))}
      </section>

      <section className="legal-cta" aria-labelledby="faq-cta-title">
        <h2 id="faq-cta-title">Une autre question sur votre projet ?</h2>
        <p>
          Décrivez-nous votre volume, vos envies et vos contraintes : nous vous répondons et
          établissons un devis gratuit et sans engagement.
        </p>
        <div className="legal-cta-actions">
          <Link className="site-cta-btn" to="/contact">
            Nous contacter <ArrowRight size={17} aria-hidden="true" />
          </Link>
          <a className="hero-tel-btn" href="tel:+33254824489">
            <Phone size={16} aria-hidden="true" /> 02 54 82 44 89
          </a>
        </div>
      </section>
    </main>
  );
}
