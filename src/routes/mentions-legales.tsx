import { createFileRoute, Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";

import { pageHead } from "@/lib/site-assets";

export const Route = createFileRoute("/mentions-legales")({
  head: ({ match }) =>
    pageHead(
      "Mentions légales | Hénault Escalier",
      "Mentions légales du site escalier-henault.fr : éditeur, hébergeur, propriété intellectuelle et traitement des données de Hénault & Cie à Binas.",
      undefined,
      {
        path: match.pathname,
        noindex: true,
        breadcrumbs: [
          { name: "Accueil", path: "/" },
          { name: "Mentions légales", path: "/mentions-legales" },
        ],
      },
    ),
  component: MentionsLegalesPage,
});

function MentionsLegalesPage() {
  return (
    <main className="legal-page">
      <nav className="stair-breadcrumb" aria-label="Fil d’Ariane">
        <Link to="/">Accueil</Link>
        <ChevronRight size={15} aria-hidden="true" />
        <span aria-current="page">Mentions légales</span>
      </nav>

      <header className="legal-hero">
        <p className="eyebrow">Informations légales</p>
        <h1>Mentions légales</h1>
        <p className="legal-lede">
          Informations relatives à l’éditeur du site escalier-henault.fr, à son hébergement et aux
          conditions d’utilisation de ses contenus.
        </p>
        <p className="legal-updated">Dernière mise à jour : 15 décembre 2026</p>
      </header>

      <article className="legal-content">
        <section>
          <h2>Éditeur du site</h2>
          <ul className="legal-list">
            <li>
              <strong>Dénomination :</strong> Hénault &amp; Cie (SARL ETS HENAULT ET CIE)
            </li>
            <li>
              <strong>Forme juridique :</strong> société à responsabilité limitée (SARL)
            </li>
            <li>
              <strong>Capital social :</strong> 7 622,45 €
            </li>
            <li>
              <strong>Siège social :</strong> 9 bis rue du Bout de la ville, 41240 Binas, France
            </li>
            <li>
              <strong>SIRET :</strong> 340 258 433 00036
            </li>
            <li>
              <strong>RCS :</strong> Blois 340 258 433
            </li>
            <li>
              <strong>Code NAF :</strong> 4332A — Travaux de menuiserie bois et PVC
            </li>
            <li>
              <strong>N° de TVA intracommunautaire :</strong> FR79 340258433
            </li>
            <li>
              <strong>Téléphone :</strong> <a href="tel:+33254824489">02 54 82 44 89</a>
            </li>
            <li>
              <strong>E-mail :</strong>{" "}
              <a href="mailto:secretariat.henaultescalier@gmail.com">
                secretariat.henaultescalier@gmail.com
              </a>
            </li>
            <li>
              <strong>Responsable de la publication :</strong> Dimitri Grenier
            </li>
          </ul>
        </section>

        <section>
          <h2>Hébergement</h2>
          <p>Le site escalier-henault.fr est hébergé en production par :</p>
          <ul className="legal-list">
            <li>
              <strong>OVH SAS (OVHcloud)</strong>
            </li>
            <li>2 rue Kellermann, 59100 Roubaix, France</li>
            <li>RCS Lille Métropole 424 761 419 00045</li>
            <li>
              Site : <a href="https://www.ovhcloud.com/fr/">ovhcloud.com</a>
            </li>
          </ul>
          <p>
            L’environnement de préproduction du site est hébergé par <strong>Vercel Inc.</strong>,
            440 N Barranca Ave #4133, Covina, CA 91723, États-Unis (
            <a href="https://vercel.com/">vercel.com</a>). Cet environnement sert uniquement aux
            tests et validations avant mise en ligne ; il n’est pas destiné au public.
          </p>
        </section>

        <section>
          <h2>Conception et réalisation</h2>
          <p>
            Site conçu et réalisé par <strong>ARIA</strong> — Agence Digital, Développement Web,
            Branding, Marketing &amp; Solutions IA —{" "}
            <a href="https://aria-mg.com/" target="_blank" rel="noreferrer">
              aria-mg.com
            </a>
            .
          </p>
        </section>

        <section>
          <h2>Propriété intellectuelle</h2>
          <p>
            L’ensemble des contenus présents sur ce site (textes, photographies, illustrations,
            logos, marques, mise en page et code) est la propriété exclusive de Hénault &amp; Cie ou
            de ses partenaires. Toute reproduction, représentation, modification ou adaptation,
            totale ou partielle, sans autorisation écrite préalable est interdite et constitue une
            contrefaçon au sens du Code de la propriété intellectuelle.
          </p>
        </section>

        <section>
          <h2>Liens hypertextes</h2>
          <p>
            Le site peut contenir des liens vers des sites tiers. Hénault &amp; Cie n’exerce aucun
            contrôle sur ces sites et décline toute responsabilité quant à leur contenu ou à leurs
            pratiques. La création d’un lien vers le site escalier-henault.fr est autorisée sous
            réserve qu’il ne porte pas atteinte à l’image de l’entreprise.
          </p>
        </section>

        <section>
          <h2>Données personnelles</h2>
          <p>
            Les informations transmises via les formulaires du site sont traitées conformément au
            Règlement général sur la protection des données (RGPD). Pour connaître les données
            collectées, leur finalité, leur durée de conservation et vos droits, consultez notre{" "}
            <Link to="/politique-de-confidentialite">politique de confidentialité</Link>.
          </p>
        </section>

        <section>
          <h2>Cookies et stockage local</h2>
          <p>
            Le site n’utilise pas de cookies publicitaires ni d’outil de mesure d’audience. Seul un
            stockage de session (<code>sessionStorage</code>) permet de ne pas réafficher la fenêtre
            d’information sur le financement pendant la visite. Ce stockage est effacé à la
            fermeture de l’onglet. Le stockage local mémorise pendant 180 jours votre choix relatif
            aux contenus externes. Les cartes, polices et certaines images hébergées par des
            services tiers ne sont chargées qu’après votre accord. Vous pouvez modifier ce choix à
            tout moment depuis le lien en bas de page ou la{" "}
            <Link to="/politique-de-confidentialite">politique de confidentialité</Link>.
          </p>
        </section>

        <section>
          <h2>Droit applicable</h2>
          <p>
            Le présent site et ses mentions légales sont soumis au droit français. En cas de litige,
            et à défaut de résolution amiable, les tribunaux français sont compétents.
          </p>
        </section>
      </article>
    </main>
  );
}
