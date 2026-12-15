import { Link, useLocation } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  Menu,
  X,
  Instagram,
  Facebook,
  ChevronUp,
  Mail,
  MapPin,
  Phone,
  Clock3,
  ArrowUpRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { usePrivacyConsent } from "@/hooks/use-privacy-consent";
import { assets, facebookUrl, instagramUrl } from "@/lib/site-assets";
export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    setOpen(false);
  }, [pathname]);
  useEffect(() => {
    document.body.classList.toggle("menu-open", open);
    return () => document.body.classList.remove("menu-open");
  }, [open]);
  return (
    <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
      <Link to="/" className="brand" aria-label="Hénault Escalier - Accueil">
        <img src={assets.logo} alt="HÉNAULT ESCALIER" decoding="async" />
      </Link>
      <Button
        variant="ghost"
        size="icon"
        className="menu-toggle"
        aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        {open ? <X /> : <Menu />}
      </Button>
      <nav className={`site-nav ${open ? "open" : ""}`} aria-label="Navigation principale">
        <Link to="/" className={pathname === "/" ? "active" : ""}>
          Accueil
        </Link>
        <Link
          to="/qui-sommes-nous"
          className={pathname.startsWith("/qui-sommes-nous") ? "active" : ""}
        >
          Qui sommes-nous
        </Link>
        <Link to="/nos-creations" className={pathname.startsWith("/nos-creations") ? "active" : ""}>
          Nos réalisations
        </Link>
        <Link
          to="/nos-escaliers"
          className={
            pathname.startsWith("/nos-escaliers") || pathname.startsWith("/escaliers")
              ? "active"
              : ""
          }
        >
          Nos escaliers
        </Link>
        <Link to="/amenagements" className={pathname.startsWith("/amenagements") ? "active" : ""}>
          Aménagements
        </Link>
        <Link
          to="/zones-intervention"
          className={pathname.startsWith("/zones-intervention") ? "active" : ""}
        >
          Zones d'intervention
        </Link>
        <Link to="/contact" hash="contact-form" className="site-cta-small">
          Demander un devis
        </Link>
        <a href="/#devis-rdv" className="site-cta-outline">
          Prendre rendez-vous
        </a>
      </nav>
    </header>
  );
}
export function SiteFooter() {
  const [showBackToTop, setShowBackToTop] = useState(false);
  const { openSettings } = usePrivacyConsent();

  useEffect(() => {
    const updateVisibility = () => setShowBackToTop(window.scrollY > 200);
    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });
    return () => window.removeEventListener("scroll", updateVisibility);
  }, []);

  return (
    <>
      <aside className="social-float" aria-label="Réseaux sociaux">
        <a href={facebookUrl} target="_blank" rel="noreferrer" aria-label="Facebook">
          <Facebook fill="currentColor" size={22} />
        </a>
        <a href={instagramUrl} target="_blank" rel="noreferrer" aria-label="Instagram">
          <Instagram size={24} />
        </a>
        <Link to="/contact" aria-label="Contact" className="contact-float">
          <Mail size={22} />
        </Link>
      </aside>
      <footer className="site-footer">
        <div className="footer-main">
          <section className="footer-about" aria-label="À propos de Hénault Escalier">
            <Link to="/" className="footer-brand" aria-label="Hénault Escalier - Accueil">
              <img src={assets.whiteLogo} alt="Hénault Escalier" loading="lazy" decoding="async" />
            </Link>
            <p>
              Des escaliers et aménagements sur mesure, conçus et fabriqués dans notre atelier de
              Binas depuis 1931.
            </p>
            <div className="footer-social" aria-label="Retrouvez-nous sur les réseaux sociaux">
              <a href={facebookUrl} aria-label="Facebook" target="_blank" rel="noreferrer">
                <Facebook size={18} aria-hidden="true" />
              </a>
              <a href={instagramUrl} aria-label="Instagram" target="_blank" rel="noreferrer">
                <Instagram size={18} aria-hidden="true" />
              </a>
            </div>
          </section>

          <nav className="footer-column" aria-label="Navigation de pied de page">
            <h2>Découvrir</h2>
            <Link to="/nos-escaliers">Nos escaliers</Link>
            <Link to="/nos-creations">Nos réalisations</Link>
            <Link to="/amenagements">Aménagements</Link>
            <Link to="/qui-sommes-nous">Qui sommes-nous ?</Link>
            <Link to="/faq">Questions fréquentes</Link>
          </nav>

          <section className="footer-column footer-contact">
            <h2>Nous contacter</h2>
            <a
              className="footer-contact-link"
              href="https://www.google.com/maps/search/?api=1&query=9+bis+rue+du+Bout+de+la+ville+41240+Binas"
              target="_blank"
              rel="noreferrer"
            >
              <MapPin size={18} aria-hidden="true" />
              <span>9 bis rue du Bout de la ville, 41240 Binas</span>
            </a>
            <a className="footer-contact-link" href="tel:+33254824489">
              <Phone size={18} aria-hidden="true" />
              <span>02 54 82 44 89</span>
            </a>
            <a className="footer-contact-link" href="mailto:secretariat.henaultescalier@gmail.com">
              <Mail size={18} aria-hidden="true" />
              <span>secretariat.henaultescalier@gmail.com</span>
            </a>
            <Link to="/contact" className="footer-cta">
              Parlons de votre projet <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          </section>

          <section className="footer-column footer-practical">
            <h2>Horaires &amp; secteur</h2>
            <div className="footer-hours">
              <Clock3 size={18} aria-hidden="true" />
              <p>
                Du lundi au vendredi
                <strong>9h00–12h30 · 13h30–18h00</strong>
              </p>
            </div>
            <p className="footer-coverage">
              Depuis Binas, nous accompagnons vos projets dans les départements 41, 45, 37, 28 et
              78.
            </p>
            <Link to="/zones-intervention" className="footer-zone-link">
              Découvrir nos zones d’intervention <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </section>
        </div>
        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} Hénault &amp; Cie. Tous droits réservés.
            <span>
              Site réalisé par{" "}
              <a href="https://aria-mg.com/" target="_blank" rel="noreferrer">
                ARIA
              </a>
            </span>
          </p>
          <nav className="footer-legal" aria-label="Informations légales et confidentialité">
            <Link to="/mentions-legales">Mentions légales</Link>
            <Link to="/politique-de-confidentialite">Confidentialité</Link>
            <button type="button" onClick={openSettings}>
              Gérer mes choix de confidentialité
            </button>
          </nav>
        </div>
      </footer>
      {showBackToTop && (
        <Button
          className="back-top"
          size="icon"
          aria-label="Retour en haut"
          title="Retour en haut"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          <ChevronUp />
        </Button>
      )}
    </>
  );
}
