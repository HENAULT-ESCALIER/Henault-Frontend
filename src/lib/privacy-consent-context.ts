import { createContext } from "react";

export interface PrivacyConsentContextValue {
  externalContentAllowed: boolean;
  openSettings: () => void;
  savePreferences: (allowExternalContent: boolean) => void;
}

export const PrivacyConsentContext = createContext<PrivacyConsentContextValue | null>(null);
