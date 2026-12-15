import { Link, useLocation } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X, Instagram, Facebook, ChevronUp, Mail } from "lucide-react";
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
        <div className="footer-inner">
          <Link to="/" className="brand" aria-label="Hénault Escalier">
            <img src={assets.whiteLogo} alt="HÉNAULT ESCALIER" loading="lazy" decoding="async" />
          </Link>
          <div>
            <strong>Hénault Escalier</strong>
            <br />
            9 bis rue du Bout de la ville - 41240 Binas
            <br />
            Tél. : <a href="tel:+33254824489">02 54 82 44 89</a>
            <br />
            Mail :{" "}
            <a href="mailto:secretariat.henaultescalier@gmail.com">
              secretariat.henaultescalier@gmail.com
            </a>
            <br />
            <small style={{ display: "block", marginTop: "6px", opacity: 0.85 }}>
              Atelier ouvert du lundi au vendredi : 9h00 à 12h30 et 13h30 à 18h00
            </small>
          </div>
          <div>
            <div className="footer-social">
              <a href={facebookUrl} aria-label="Facebook" target="_blank" rel="noreferrer">
                <Facebook size={17} />
              </a>
              <a href={instagramUrl} aria-label="Instagram" target="_blank" rel="noreferrer">
                <Instagram size={17} />
              </a>
            </div>
            <p style={{ margin: "0 0 8px", fontSize: "11px", opacity: 0.85 }}>
              Intervention : Blois, Orléans, Tours, Chartres, Dreux, Versailles, Vendôme,
              Châteaudun, Beaugency
            </p>
            <Link to="/faq">Questions fréquentes</Link>
            <br />
            <Link to="/nos-escaliers">Types d’escaliers</Link>
            <br />
            <Link to="/nos-creations">Nos réalisations</Link>
            <br />
            <Link to="/politique-de-confidentialite">Politique de confidentialité</Link>
            <br />
            <button type="button" className="privacy-settings-link" onClick={openSettings}>
              Gérer mes choix de confidentialité
            </button>
            <br />
            <Link to="/mentions-legales">Mentions légales</Link>
            <p style={{ margin: "10px 0 0", fontSize: "11px", opacity: 0.85 }}>
              Site réalisé par{" "}
              <a href="https://aria-mg.com/" target="_blank" rel="noreferrer">
                ARIA
              </a>
            </p>
          </div>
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
