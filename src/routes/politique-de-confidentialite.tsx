import { createFileRoute, Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";

import { usePrivacyConsent } from "@/hooks/use-privacy-consent";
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
  const { openSettings } = usePrivacyConsent();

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
        <p className="legal-updated">Dernière mise à jour : 15 décembre 2026</p>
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
          <p>Selon le formulaire utilisé, nous recueillons les informations que vous saisissez :</p>
          <ul className="legal-list">
            <li>
              contact : prénom, nom, adresse e-mail, téléphone si fourni, sujet et contenu du
              message ;
            </li>
            <li>
              demande de devis : nom, téléphone, e-mail, commune ou code postal et informations sur
              le projet (type d’escalier, matériaux, travaux, échéance et dimensions éventuelles) ;
            </li>
            <li>
              rendez-vous : nom, téléphone, e-mail, adresse du chantier, secteur, date et créneau
              souhaités, informations d’accès ou remarques éventuelles ;
            </li>
            <li>
              choix de financement : si vous cochez l’option correspondante, cette préférence est
              incluse dans le message adressé à Hénault &amp; Cie. Le site ne transmet pas
              automatiquement votre demande à ARKEA.
            </li>
            <li>
              données techniques : informations nécessaires à l’hébergement et à la sécurité du
              site, telles que l’adresse IP, la date de connexion et des informations sur le
              navigateur.
            </li>
          </ul>
          <p>
            Les champs obligatoires sont signalés dans les formulaires. Ne saisissez pas de données
            sensibles qui ne sont pas nécessaires à votre demande.
          </p>
        </section>

        <section>
          <h2>Finalités et bases légales</h2>
          <p>Vos données sont utilisées pour :</p>
          <ul className="legal-list">
            <li>
              répondre à une demande, étudier un projet, préparer un devis ou organiser une visite —
              base légale : mesures précontractuelles prises à votre demande (article 6, paragraphe
              1, point b du RGPD) ;
            </li>
            <li>
              assurer le suivi d’un devis ou d’un projet, et conserver les éléments nécessaires à la
              gestion d’un contrat et au respect des obligations légales — base légale : exécution
              du contrat, mesures précontractuelles ou obligation légale selon le cas ;
            </li>
            <li>
              afficher les cartes et les polices fournies par des services externes — base légale :
              votre consentement préalable, que vous pouvez retirer à tout moment.
            </li>
          </ul>
        </section>

        <section>
          <h2>Destinataires et sous-traitants</h2>
          <p>
            Vos données sont accessibles aux seuls collaborateurs de Hénault &amp; Cie concernés par
            votre demande. Elles ne sont ni vendues ni utilisées pour de la publicité. Elles sont
            transmises aux prestataires suivants lorsque cela est nécessaire :
          </p>
          <ul className="legal-list">
            <li>
              <strong>EmailJS Pte. Ltd.</strong> : réception technique et acheminement des demandes
              de formulaire vers notre boîte de réception. Selon ses réglages et sa politique, le
              service peut traiter les requêtes et leurs métadonnées ;
            </li>
            <li>
              <strong>Google (Gmail)</strong> : fournisseur de la boîte de réception à laquelle les
              demandes sont acheminées ;
            </li>
            <li>
              <strong>OVHcloud</strong> (OVH SAS, France) : hébergement du site en production et
              traitement de données techniques de connexion ;
            </li>
            <li>
              <strong>Google Maps et Google Fonts</strong> : cartes et polices, chargées uniquement
              après votre accord ;
            </li>
            <li>
              <strong>OpenStreetMap Foundation</strong> : tuiles cartographiques, chargées
              uniquement après votre accord. Leaflet est la bibliothèque technique utilisée pour
              afficher certaines cartes ; elle ne fournit pas les fonds de carte.
            </li>
            {/*}
            <li>
              <strong>Builder.io</strong> : hébergement de certaines images du site, chargées
              uniquement après votre accord.
            </li>
            */}
          </ul>
          <p>
            Lorsque vous acceptez les contenus externes, les fournisseurs de cartes et de polices
            peuvent recevoir des informations techniques comme votre adresse IP, votre navigateur et
            la page consultée, conformément à leurs propres politiques de confidentialité.
          </p>
        </section>

        <section>
          <h2>Transferts hors Union européenne</h2>
          <p>
            L’hébergement de production est assuré par OVHcloud en France. EmailJS et les services
            Google peuvent traiter certaines données en dehors de l’Espace économique européen,
            notamment selon leurs infrastructures et sous-traitants. Ces éventuels transferts
            doivent être encadrés par les garanties prévues par le RGPD et les engagements
            contractuels applicables aux services utilisés. Les politiques des prestataires sont
            accessibles depuis leurs sites respectifs.
          </p>
        </section>

        <section>
          <h2>Durée de conservation</h2>
          <ul className="legal-list">
            <li>
              demandes de contact, de devis non accepté et de rendez-vous : au plus tard 3 ans après
              le dernier échange, sauf demande d’effacement anticipée ou nécessité de conserver
              certains éléments pour établir, exercer ou défendre un droit ;
            </li>
            <li>
              devis acceptés et dossiers clients : durée nécessaire à la relation contractuelle,
              puis archivage limité aux obligations légales applicables (par exemple, les pièces
              comptables pendant la durée légale de conservation) et à la gestion des garanties ou
              litiges ;
            </li>
            <li>
              données techniques et journaux de connexion : durée nécessaire à la sécurité et au
              fonctionnement du site, selon la configuration de l’hébergeur ;
            </li>
            <li>
              choix relatifs aux contenus externes : 180 jours dans le stockage local du navigateur,
              puis un nouveau choix vous est demandé.
            </li>
          </ul>
        </section>

        <section>
          <h2>Vos droits</h2>
          <p>
            Conformément au RGPD et à la loi Informatique et Libertés, vous disposez d’un droit
            d’accès, de rectification, d’effacement, de limitation du traitement et, selon les
            conditions prévues par la loi, d’opposition et de portabilité. Lorsque le traitement
            repose sur votre consentement, vous pouvez le retirer à tout moment sans remettre en
            cause la licéité du traitement antérieur.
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
            Le site n’utilise pas de cookie publicitaire ni d’outil de mesure d’audience. Le
            navigateur conserve deux préférences fonctionnelles : un stockage de session (
            <code>sessionStorage</code>, clé <code>henault_financing_dismissed</code>) pour ne pas
            réafficher la fenêtre d’information sur le financement pendant la visite, et un stockage
            local (<code>localStorage</code>, clé <code>henault_privacy_preferences_v1</code>) pour
            mémoriser votre choix concernant les contenus externes pendant 180 jours.
          </p>
          <p>
            Les cartes Google Maps, les fonds OpenStreetMap, les polices Google et certaines images
            hébergées par Builder.io ne sont pas chargés avant votre accord. Vous pouvez accepter ou
            refuser ces contenus dans le bandeau de choix, puis modifier ou retirer votre choix à
            tout moment avec le bouton « Gérer mes choix de confidentialité » en bas de page. Si
            vous les acceptez, ces fournisseurs peuvent appliquer leurs propres technologies et
            règles de confidentialité.
          </p>
          <button type="button" className="privacy-policy-manage" onClick={openSettings}>
            Gérer mes choix de confidentialité
          </button>
          <ul className="legal-list">
            <li>
              <a href="https://policies.google.com/privacy" target="_blank" rel="noreferrer">
                Politique de confidentialité de Google
              </a>
            </li>
            <li>
              <a
                href="https://osmfoundation.org/wiki/Privacy_Policy"
                target="_blank"
                rel="noreferrer"
              >
                Politique de confidentialité de l’OpenStreetMap Foundation
              </a>
            </li>
            <li>
              <a href="https://www.builder.io/legal/privacy" target="_blank" rel="noreferrer">
                Politique de confidentialité de Builder.io
              </a>
            </li>
            <li>
              <a
                href="https://www.emailjs.com/legal/privacy-policy/"
                target="_blank"
                rel="noreferrer"
              >
                Politique de confidentialité d’EmailJS
              </a>
            </li>
          </ul>
        </section>

        <section>
          <h2>Sécurité</h2>
          <p>
            Le site utilise une connexion HTTPS. Hénault &amp; Cie limite l’accès aux demandes aux
            personnes qui en ont besoin pour y répondre et s’appuie sur les mesures de sécurité
            proposées par ses prestataires.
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
