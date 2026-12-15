import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Phone, Mail, MapPin } from "lucide-react";
import { assets, pageHead } from "@/lib/site-assets";
import { sendFormSubmission } from "@/lib/email-submissions";
import { toast } from "sonner";
import { ExternalContentNotice } from "@/components/privacy-consent";
import { usePrivacyConsent } from "@/hooks/use-privacy-consent";
export const Route = createFileRoute("/contact")({
  head: ({ match }) =>
    pageHead(
      "Contact & devis escalier sur mesure | Hénault Escalier",
      "Contactez notre atelier à Binas pour étudier votre escalier sur mesure. Devis gratuit, étude à domicile et pose dans les départements 41, 45, 37, 28 et 78.",
      undefined,
      {
        path: match.pathname,
        breadcrumbs: [
          { name: "Accueil", path: "/" },
          { name: "Contact", path: "/contact" },
        ],
      },
    ),
  component: Contact,
});
function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const { externalContentAllowed } = usePrivacyConsent();
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setSubmitting(true);
    try {
      await sendFormSubmission({
        data: {
          type: "contact",
          firstName: String(data.get("firstName") || ""),
          lastName: String(data.get("lastName") || ""),
          email: String(data.get("email") || ""),
          phone: String(data.get("phone") || ""),
          subject: String(data.get("subject") || ""),
          message: String(data.get("message") || ""),
          consent: data.get("consent") === "on",
        },
      });
      setSubmitted(true);
      toast.success("Votre message a bien été envoyé.");
    } catch {
      toast.error("L'envoi de votre message a échoué. Merci de réessayer.");
    } finally {
      setSubmitting(false);
    }
  }
  return (
    <main className="contact-view">
      <section className="contact-band">
        <div className="contact-layout">
          <div className="contact-introduction">
            <h1>Un projet d’escalier ?</h1>
            <div className="contact-copy">
              <p>
                <strong>
                  Vous avez un projet d’escalier dans les secteurs d’Orléans, Beaugency (45),
                  Chartres, Châteaudun, Dreux (28), Blois, Vendôme (41), Tours (37) ou Versailles
                  (78) ?
                </strong>
              </p>
              <p>
                Contactez-nous pour toutes vos demandes d’escaliers en remplissant le formulaire
                ci-contre ou par téléphone au 02 54 82 44 89.
              </p>
              <p>Nous vous répondrons dans les plus brefs délais.</p>
            </div>
            <div className="contact-address">
              <img
                src={assets.hero}
                alt="Escalier sur mesure Hénault Escalier en bois naturel"
                loading="eager"
                fetchPriority="high"
                decoding="async"
              />
              <address>
                <a href="tel:+33254824489">
                  <Phone aria-hidden="true" />
                  02 54 82 44 89
                </a>
                <a href="mailto:secretariat.henaultescalier@gmail.com">
                  <Mail aria-hidden="true" />
                  secretariat.henaultescalier@gmail.com
                </a>
                <div>
                  <MapPin aria-hidden="true" />
                  <span>
                    9 bis rue du Bout de la ville
                    <br />
                    41240 Binas
                  </span>
                </div>
              </address>
            </div>
          </div>
          <div className="contact-form-column">
            <h2>Contactez-nous !</h2>
            <form id="contact-form" className="contact-form" onSubmit={submit}>
              <div className="contact-name-fields">
                <Input
                  name="firstName"
                  aria-label="Prénom"
                  placeholder="Prénom*"
                  autoComplete="given-name"
                  required
                />
                <Input
                  name="lastName"
                  aria-label="Nom"
                  placeholder="Nom*"
                  autoComplete="family-name"
                  required
                />
              </div>
              <Input
                type="email"
                name="email"
                aria-label="E-mail"
                placeholder="E-mail*"
                autoComplete="email"
                required
              />
              <Input
                type="tel"
                name="phone"
                aria-label="Téléphone"
                placeholder="Téléphone"
                autoComplete="tel"
              />
              <Input name="subject" aria-label="Sujet" placeholder="Sujet*" required />
              <Textarea
                name="message"
                aria-label="Message"
                placeholder={"Votre Message*\n"}
                required
              />
              <label className="contact-consent">
                <input type="checkbox" name="consent" required />
                <span>
                  J’accepte la{" "}
                  <Link to="/politique-de-confidentialite">politique de confidentialité</Link>
                </span>
              </label>
              <p className="contact-privacy">
                En remplissant ce formulaire, vous acceptez que <strong>Hénault Escalier</strong>,
                responsable du traitement, collecte vos données afin de répondre à votre message.
                Pour faire valoir votre droit d’accès ou d’effacement, consultez notre{" "}
                <Link to="/politique-de-confidentialite">Politique de confidentialité</Link>
              </p>
              <Button type="submit" className="site-cta contact-submit" disabled={submitting}>
                {submitting ? "Envoi en cours…" : "ENVOYER"}
              </Button>
              {submitted && (
                <p role="status" className="contact-status">
                  Votre message a bien été envoyé. Notre équipe vous répondra dès que possible.
                </p>
              )}
            </form>
          </div>
        </div>
      </section>
      <section className="contact-map" aria-label="Localisation de Hénault Escalier à Binas">
        {externalContentAllowed ? (
          <iframe
            title="Carte - Hénault Escalier, Binas"
            src="https://maps.google.com/maps?q=9%20bis%20Rue%20du%20Bout%20de%20la%20Ville%2041240%20Binas&z=10&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        ) : (
          <ExternalContentNotice service="la carte Google Maps" />
        )}
      </section>
    </main>
  );
}
