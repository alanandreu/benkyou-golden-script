export type Lang = "es" | "ca" | "en" | "ja";
export type Translation = { ca: string; en: string; ja: string };
export type TranslationTable = Record<string, Translation>;
