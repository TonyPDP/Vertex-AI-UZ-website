/** Global site config — edit contacts here, they propagate everywhere. */
export const SITE = {
  name: "Vertex AI UZ",
  url: "https://vertexai.uz",
  telegram: "https://t.me/buildwithtony",
  instagram: "https://instagram.com/vertexai.uz",
  email: "hello@vertexai.uz", // TODO: replace with real inbox
  phone: "+998 90 000 00 00", // TODO: replace with real number
  city: "Tashkent, Uzbekistan",
  /** ITEM 1 — drop your reel at public/videos/showreel.mp4 (20-30s, h264, ≤10MB). */
  showreel: "/videos/showreel.mp4",
} as const;

export type Locale = "uz" | "en" | "ru";
export type Localized = Record<Locale, string>;
