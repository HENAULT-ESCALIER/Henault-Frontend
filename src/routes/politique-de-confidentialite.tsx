import { createFileRoute, Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";

import { pageHead } from "@/lib/site-assets";

export const Route = createFileRoute("/politique-de-confidentialite")({
  head: ({ match }) =>
    pageHead(
      "Politique de confidentialité | Hénault Escalier",
      "Comment Hénault Escalier collecte, utilise et protège vos données personnelles via ses formulaires de contact, de devis et de simulation.",
      undefined,
      {
        path: match.pathname,
        noindex: true,
        breadcrumbs: [
          { name: "Accueil", path: "/" },
          { name: "Politique de confidentialité", path: "/politique-de-confidentialite" },
        ],
      },
    ),
  component: PolitiqueConfidentialitePage,
});

function PolitiqueConfidentialitePage() {
  return (
    <main className="legal-page">
      <nav className="stair-breadcrumb" aria-label="Fil d’Ariane">
        <Link to="/">Accueil</Link>
        <ChevronRight size={15} aria-hidden="true" />
        <span aria-current="page">Politique de confidentialité</span>
      </nav>

      <header className="legal-hero">
        <p className="eyebrow">Vos données personnelles</p>
        <h1>Politique de confidentialité</h1>
        <p className="legal-lede">
          Hénault &amp; Cie accorde une attention particulière à la protection de vos données. Cette
          page explique quelles informations nous collectons, pourquoi et comment vous pouvez
          exercer vos droits.
        </p>
        <p className="legal-updated">Dernière mise à jour : 8 décembre 2026</p>
      </header>

      <article className="legal-content">
        <section>
          <h2>Responsable du traitement</h2>
          <p>
            Le responsable du traitement est <strong>Hénault &amp; Cie</strong>, SARL dont le siège
            social se situe au 9 bis rue du Bout de la ville, 41240 Binas, France.
          </p>
          <ul className="legal-list">
            <li>
              <strong>E-mail :</strong>{" "}
              <a href="mailto:secretariat.henaultescalier@gmail.com">
                secretariat.henaultescalier@gmail.com
              </a>
            </li>
            <li>
              <strong>Téléphone :</strong> <a href="tel:+33254824489">02 54 82 44 89</a>
            </li>
          </ul>
        </section>

        <section>
          <h2>Données collectées</h2>
          <p>
            Les données sont collectées uniquement lorsque vous remplissez volontairement un
            formulaire sur le site (contact, demande de devis, prise de rendez-vous ou simulation de
            devis) :
          </p>
          <ul className="legal-list">
            <li>Identité : nom, prénom ;</li>
            <li>Coordonnées : adresse e-mail, numéro de téléphone, adresse postale ;</li>
            <li>
              Informations sur le projet : type d’escalier, matériaux, nature des travaux, délais,
              zone d’intervention, message et préférences de rendez-vous.
            </li>
          </ul>
          <p>
            Aucune donnée dite sensible (santé, religion, origine, opinion politique, etc.) n’est
            demandée. Les champs obligatoires sont signalés dans les formulaires.
          </p>
        </section>

        <section>
          <h2>Finalités et bases légales</h2>
          <p>Vos données sont utilisées pour :</p>
          <ul className="legal-list">
            <li>
              répondre à vos demandes de contact et organiser un rendez-vous — base légale : mesures
              précontractuelles prises à votre demande (article 6.1.b du RGPD) ;
            </li>
            <li>
              établir et transmettre un devis, puis assurer le suivi commercial du projet — base
              légale : mesures précontractuelles et intérêt légitime de l’entreprise (article 6.1.f)
              ;
            </li>
            <li>
              améliorer la qualité de nos réponses et de nos services — base légale : intérêt
              légitime ;
            </li>
            <li>
              vous adresser, le cas échéant, des informations sur nos réalisations — base légale :
              votre consentement (article 6.1.a), révocable à tout moment.
            </li>
          </ul>
        </section>

        <section>
          <h2>Destinataires et sous-traitants</h2>
          <p>
            Vos données sont accessibles aux seuls collaborateurs de Hénault &amp; Cie concernés par
            votre demande. Elles ne sont jamais vendues ni cédées à des tiers à des fins
            commerciales. Nous faisons appel aux prestataires techniques suivants :
          </p>
          <ul className="legal-list">
            <li>
              <strong>EmailJS</strong> (EmailJS Inc., États-Unis) : acheminement des messages
              envoyés depuis les formulaires vers notre boîte de réception ;
            </li>
            <li>
              <strong>OVHcloud</strong> (OVH SAS, France) : hébergement du site en production et
              journaux techniques de connexion ;
            </li>
            <li>
              <strong>Vercel</strong> (Vercel Inc., États-Unis) : hébergement de l’environnement de
              préproduction, utilisé uniquement pour les tests avant mise en ligne ;
            </li>
            <li>
              <strong>Google Maps</strong> (Google Ireland Ltd.) : affichage de la carte sur la page
              Contact ;
            </li>
            <li>
              <strong>OpenStreetMap</strong> et <strong>Leaflet</strong> : fonds de carte des zones
              d’intervention ;
            </li>
            <li>
              <strong>Google Fonts</strong> (Google Ireland Ltd.) : chargement des polices
              d’affichage.
            </li>
          </ul>
        </section>

        <section>
          <h2>Transferts hors Union européenne</h2>
          <p>
            L’hébergement de production OVHcloud est situé en France. Certains prestataires (Vercel
            pour la préproduction, EmailJS et Google) sont établis aux États-Unis ou peuvent traiter
            des données en dehors de l’Union européenne. Ces transferts sont encadrés par les
            clauses contractuelles types de la Commission européenne et, lorsque cela est
            applicable, par les mécanismes de conformité prévus par le RGPD.
          </p>
        </section>

        <section>
          <h2>Durée de conservation</h2>
          <ul className="legal-list">
            <li>
              Demandes de contact et de rendez-vous : 3 ans à compter du dernier échange, sauf
              demande d’effacement anticipée ;
            </li>
            <li>
              Devis non acceptés : 3 ans à compter de leur émission ; devis acceptés et dossiers
              clients : durée nécessaire à l’exécution du contrat et aux obligations légales
              (comptables, fiscales, garanties) ;
            </li>
            <li>
              Journaux techniques de connexion : durée limitée définie par l’hébergeur, généralement
              quelques semaines.
            </li>
          </ul>
        </section>

        <section>
          <h2>Vos droits</h2>
          <p>
            Conformément au RGPD et à la loi Informatique et Libertés, vous disposez d’un droit
            d’accès, de rectification, d’effacement, d’opposition, de limitation du traitement et de
            portabilité de vos données. Vous pouvez également retirer votre consentement à tout
            moment.
          </p>
          <p>
            Pour exercer ces droits, écrivez-nous à{" "}
            <a href="mailto:secretariat.henaultescalier@gmail.com">
              secretariat.henaultescalier@gmail.com
            </a>{" "}
            ou par courrier à Hénault &amp; Cie, 9 bis rue du Bout de la ville, 41240 Binas. Une
            réponse vous sera apportée dans un délai d’un mois. Si vous estimez que vos droits ne
            sont pas respectés, vous pouvez introduire une réclamation auprès de la CNIL (
            <a href="https://www.cnil.fr/" target="_blank" rel="noreferrer">
              www.cnil.fr
            </a>
            ).
          </p>
        </section>

        <section>
          <h2>Cookies et stockage local</h2>
          <p>
            Le site n’utilise <strong>aucun cookie publicitaire ni de mesure d’audience</strong>.
            Seul un stockage de session (<code>sessionStorage</code>, clé{" "}
            <code>henault_financing_dismissed</code>) mémorise que vous avez fermé la fenêtre
            d’information sur le financement, afin de ne pas la réafficher pendant votre visite. Il
            est automatiquement supprimé à la fermeture de l’onglet ou du navigateur.
          </p>
          <p>
            Les services externes intégrés au site (carte Google Maps, fonds de carte OpenStreetMap
            et polices Google Fonts) peuvent déposer leurs propres cookies ou traces techniques lors
            de leur chargement. Vous pouvez les bloquer via les réglages de votre navigateur, au
            risque d’une dégradation de l’affichage de la carte.
          </p>
        </section>

        <section>
          <h2>Sécurité</h2>
          <p>
            Nous mettons en œuvre des mesures techniques et organisationnelles appropriées pour
            protéger vos données contre la perte, l’altération, l’accès ou la divulgation non
            autorisés : connexion chiffrée (HTTPS), accès restreint aux personnes habilitées et
            prestataires présentant des garanties de sécurité.
          </p>
        </section>

        <section>
          <h2>Modifications</h2>
          <p>
            Cette politique de confidentialité peut être mise à jour pour tenir compte de
            l’évolution du site ou de la réglementation. La date de dernière mise à jour figure en
            haut de page. Pour toute question, consultez également nos{" "}
            <Link to="/mentions-legales">mentions légales</Link>.
          </p>
        </section>
      </article>
    </main>
  );
}
