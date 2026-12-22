import { useEffect, useState } from "react";
import { CalendarDays, Check, X } from "lucide-react";
import { Button } from "@/components/ui/button";

// Fin de la fermeture : le pop-up disparaît à partir du 4 janvier 2027 (00h00).
const CLOSURE_END = new Date(2027, 0, 4, 0, 0, 0);
const DISMISS_KEY = "henault_closure_dismissed";

export function ClosurePopup() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (new Date() >= CLOSURE_END) return;
    if (sessionStorage.getItem(DISMISS_KEY)) return;

    const timer = setTimeout(() => {
      setIsOpen(true);
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  function handleClose() {
    setIsOpen(false);
    sessionStorage.setItem(DISMISS_KEY, "true");
  }

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        handleClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      className="taux-zero-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="closure-title"
      onClick={handleClose}
    >
      <div className="taux-zero-modal" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="taux-zero-close"
          onClick={handleClose}
          aria-label="Fermer la fenêtre"
        >
          <X size={20} />
        </button>

        <div className="taux-zero-tag">
          <CalendarDays size={14} className="taux-zero-tag-icon" />
          <span>Fermeture annuelle</span>
        </div>

        <h2 id="closure-title" className="taux-zero-title">
          Fermé du 24 décembre au <span className="taux-zero-highlight">3 janvier 2027</span>
        </h2>

        <p className="taux-zero-intro">
          Nos ateliers et nos bureaux sont fermés du jeudi 24 décembre 2026 au dimanche 3 janvier
          2027 inclus. Nous vous retrouvons dès le lundi 4 janvier 2027 pour vos projets d'escalier
          sur mesure.
        </p>

        <div className="taux-zero-actions">
          <Button type="button" className="taux-zero-cta-btn" onClick={handleClose}>
            <span>J'ai compris</span>
            <Check size={17} />
          </Button>
        </div>
      </div>
    </div>
  );
}
