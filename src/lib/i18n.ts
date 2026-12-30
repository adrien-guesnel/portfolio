import en from "../../messages/en.json";
import fr from "../../messages/fr.json";

export const LOCALES = ["fr", "en"] as const;
export type Locale = (typeof LOCALES)[number];
export type Messages = typeof fr;

const MESSAGES: Record<Locale, Messages> = { fr, en };

export const getMessages = (locale: Locale) => MESSAGES[locale];
export const otherLocale = (locale: Locale): Locale => (locale === "fr" ? "en" : "fr");
