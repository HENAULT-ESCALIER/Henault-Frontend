import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Phone, Mail, MapPin } from "lucide-react";
import { assets, pageHead } from "@/lib/site-assets";
import { sendFormSubmission } from "@/lib/email-submissions";
import { toast } from "sonner";
export const Route = createFileRoute("/contact")({
  head: () =>
    pageHead(
      "Contact - Hénault Escalier",
      "Contactez Hénault Escalier à Binas pour votre projet d’escalier sur mesure en région Centre et Île-de-France.",
    ),
  component: Contact,
});
function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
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
              <img src={assets.hero} alt="Escalier sur mesure Hénault Escalier en bois naturel" />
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
                    41200 Romorantin
                  </span>
                </div>
              </address>
            </div>
          </div>
          <div className="contact-form-column">
            <h2>Contactez-nous !</h2>
            <form className="contact-form" onSubmit={submit}>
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
                placeholder={"Message*\nMessage*"}
                required
              />
              <label className="contact-consent">
                <input type="checkbox" name="consent" required />
                <span>
                  J’accepte la{" "}
                  <a
                    href="https://escalier-henault.fr/politique-de-confidentialite/"
                    target="_blank"
                    rel="noreferrer"
                  >
                    politique de confidentialité
                  </a>
                </span>
              </label>
              <p className="contact-privacy">
                En remplissant ce formulaire, vous acceptez que <strong>Hénault Escalier</strong>,
                responsable du traitement, collecte vos données afin de répondre à votre message.
                Pour faire valoir votre droit d’accès ou d’effacement, consultez notre{" "}
                <a
                  href="https://escalier-henault.fr/politique-de-confidentialite/"
                  target="_blank"
                  rel="noreferrer"
                >
                  Politique de confidentialité
                </a>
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
      <section className="contact-map" aria-label="Localisation de Hénault Escalier à Romorantin">
        <iframe
          title="Carte - Hénault Escalier, Romorantin"
          src="https://maps.google.com/maps?q=Henault%20Et%20Cie%209%20Rue%20du%20Bout%20de%20la%20Ville%2041200%20Romorantin&z=9&output=embed"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </section>
    </main>
  );
}
