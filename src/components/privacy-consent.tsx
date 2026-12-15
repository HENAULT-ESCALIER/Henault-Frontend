import { useEffect, useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { PrivacyConsentContext } from "@/lib/privacy-consent-context";
import { usePrivacyConsent } from "@/hooks/use-privacy-consent";

const STORAGE_KEY = "henault_privacy_preferences_v1";
const CONSENT_DURATION_MS = 180 * 24 * 60 * 60 * 1000;

interface StoredPreferences {
  externalContent: boolean;
  decidedAt: number;
}

function isStoredPreferences(value: unknown): value is StoredPreferences {
  return (
    typeof value === "object" &&
    value !== null &&
    "externalContent" in value &&
    typeof value.externalContent === "boolean" &&
    "decidedAt" in value &&
    typeof value.decidedAt === "number" &&
    Number.isFinite(value.decidedAt) &&
    value.decidedAt > 0
  );
}

function loadExternalFonts() {
  if (document.getElementById("external-fonts")) return;

  const googleFonts = document.createElement("link");
  googleFonts.rel = "preconnect";
  googleFonts.href = "https://fonts.googleapis.com";
  googleFonts.id = "external-fonts-preconnect";

  const googleFontsStatic = document.createElement("link");
  googleFontsStatic.rel = "preconnect";
  googleFontsStatic.href = "https://fonts.gstatic.com";
  googleFontsStatic.crossOrigin = "anonymous";
  googleFontsStatic.id = "external-fonts-static-preconnect";

  const stylesheet = document.createElement("link");
  stylesheet.rel = "stylesheet";
  stylesheet.href =
    "https://fonts.googleapis.com/css2?family=Open+Sans:wght@400;600;700&family=Roboto+Slab:wght@400;700&display=swap";
  stylesheet.id = "external-fonts";

  document.head.append(googleFonts, googleFontsStatic, stylesheet);
}

function unloadExternalFonts() {
  document
    .querySelectorAll(
      "#external-fonts, #external-fonts-preconnect, #external-fonts-static-preconnect",
    )
    .forEach((link) => link.remove());
}

export function PrivacyConsentProvider({ children }: { children: ReactNode }) {
  const [externalContentAllowed, setExternalContentAllowed] = useState(false);
  const [hasDecision, setHasDecision] = useState(false);
  const [isReady, setIsReady] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [allowExternalContentDraft, setAllowExternalContentDraft] = useState(false);
  const [storageError, setStorageError] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed: unknown = JSON.parse(saved);
        const now = Date.now();
        if (
          isStoredPreferences(parsed) &&
          parsed.decidedAt <= now &&
          now - parsed.decidedAt < CONSENT_DURATION_MS
        ) {
          setExternalContentAllowed(parsed.externalContent);
          setHasDecision(true);
        }
      }
    } catch {
      setStorageError(true);
    }
    setIsReady(true);
  }, []);

  useEffect(() => {
    if (externalContentAllowed) {
      loadExternalFonts();
    } else {
      unloadExternalFonts();
    }
  }, [externalContentAllowed]);

  useEffect(() => {
    if (!isSettingsOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsSettingsOpen(false);
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [isSettingsOpen]);

  function savePreferences(allow: boolean) {
    setExternalContentAllowed(allow);
    setHasDecision(true);
    setAllowExternalContentDraft(allow);
    setIsSettingsOpen(false);

    try {
      const preferences: StoredPreferences = {
        externalContent: allow,
        decidedAt: Date.now(),
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(preferences));
      setStorageError(false);
    } catch {
      setStorageError(true);
    }
  }

  function openSettings() {
    setAllowExternalContentDraft(externalContentAllowed);
    setIsSettingsOpen(true);
  }

  return (
    <PrivacyConsentContext.Provider
      value={{ externalContentAllowed, openSettings, savePreferences }}
    >
      {children}
      {isReady && !hasDecision && !isSettingsOpen && (
        <aside className="privacy-consent-banner" aria-labelledby="privacy-consent-title">
          <div className="privacy-consent-copy">
            <h2 id="privacy-consent-title">Votre choix concernant les services externes</h2>
            <p>
              Les cartes, polices et certaines images sont fournies par des services externes
              (Google, OpenStreetMap et Builder.io) et peuvent transmettre des informations
              techniques, notamment votre adresse IP. Aucun de ces contenus n’est chargé avant votre
              choix. Vous pouvez accepter, refuser ou modifier votre choix à tout moment. Consultez
              notre <Link to="/politique-de-confidentialite">politique de confidentialité</Link>.
            </p>
          </div>
          <div className="privacy-consent-actions">
            <button type="button" onClick={() => savePreferences(false)}>
              Tout refuser
            </button>
            <button type="button" onClick={openSettings}>
              Personnaliser
            </button>
            <button
              type="button"
              className="privacy-consent-accept"
              onClick={() => savePreferences(true)}
            >
              Tout accepter
            </button>
          </div>
        </aside>
      )}
      {isReady && isSettingsOpen && (
        <div
          className="privacy-consent-overlay"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setIsSettingsOpen(false);
          }}
        >
          <section
            className="privacy-consent-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="privacy-settings-title"
          >
            <h2 id="privacy-settings-title">Paramètres de confidentialité</h2>
            <p>
              Les contenus externes comprennent les cartes Google Maps et OpenStreetMap, les polices
              Google et certaines images hébergées par Builder.io. Si vous les autorisez, ces
              services reçoivent des informations techniques liées à votre connexion.
            </p>
            <label className="privacy-consent-option">
              <input
                type="checkbox"
                checked={allowExternalContentDraft}
                onChange={(event) => setAllowExternalContentDraft(event.target.checked)}
              />
              <span>Autoriser le chargement des cartes, polices et images externes</span>
            </label>
            {storageError && (
              <p className="privacy-consent-error" role="alert">
                Le navigateur n’a pas pu mémoriser ce choix. Il s’appliquera à cette visite, mais
                pourra être redemandé lors d’une prochaine visite.
              </p>
            )}
            <div className="privacy-consent-dialog-actions">
              <button type="button" onClick={() => savePreferences(false)}>
                Tout refuser
              </button>
              <button
                type="button"
                className="privacy-consent-accept"
                onClick={() => savePreferences(allowExternalContentDraft)}
              >
                Enregistrer mon choix
              </button>
            </div>
          </section>
        </div>
      )}
      {isReady && hasDecision && storageError && (
        <p className="privacy-consent-storage-warning" role="status">
          Votre choix de confidentialité ne peut pas être mémorisé par ce navigateur.
        </p>
      )}
    </PrivacyConsentContext.Provider>
  );
}

export function ExternalContentNotice({ service }: { service: string }) {
  const { savePreferences } = usePrivacyConsent();

  return (
    <div className="external-content-notice">
      <p>
        L’affichage de {service} nécessite un service tiers. Il pourra recevoir des informations
        techniques, notamment votre adresse IP. L’autorisation concerne également les autres cartes,
        polices et images externes du site.
      </p>
      <button type="button" onClick={() => savePreferences(true)}>
        Autoriser les contenus externes
      </button>
    </div>
  );
}

export function ConsentImage({
  src,
  alt,
  className,
}: {
  src: string;
  alt: string;
  className: string;
}) {
  const { externalContentAllowed } = usePrivacyConsent();

  if (!src.startsWith("https://cdn.builder.io/") || externalContentAllowed) {
    return <img src={src} alt={alt} className={className} loading="lazy" />;
  }

  return (
    <div
      className={`external-image-blocked ${className}`}
      role="img"
      aria-label={`${alt} — image externe non chargée`}
    >
      <span>Image hébergée par Builder.io, non chargée sans votre accord.</span>
      <span>Vous pouvez modifier votre choix depuis le lien en bas de page.</span>
    </div>
  );
}
