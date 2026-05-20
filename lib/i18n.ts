export const supportedLocales = [
  { code: "en", label: "English" },
  { code: "te", label: "తెలుగు" },
  { code: "hi", label: "हिन्दी" }
] as const;

export type SupportedLocale = (typeof supportedLocales)[number]["code"];

export function getLocaleLabel(code: string) {
  return supportedLocales.find((item) => item.code === code)?.label || supportedLocales[0].label;
}

