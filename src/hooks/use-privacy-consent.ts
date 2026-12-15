import { useContext } from "react";
import { PrivacyConsentContext } from "@/lib/privacy-consent-context";

export function usePrivacyConsent() {
  const context = useContext(PrivacyConsentContext);
  if (!context) {
    throw new Error("usePrivacyConsent doit être utilisé dans PrivacyConsentProvider.");
  }
  return context;
}
