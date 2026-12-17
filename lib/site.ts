/**
 * Everything about the site that isn't page copy, in one place.
 *
 * Before going live, set NEXT_PUBLIC_SITE_URL (canonical URLs, sitemap,
 * Open Graph) and fill in the values marked TODO: they show up in the
 * privacy policy, terms and support pages.
 */

const envUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "");

export const site = {
  name: "Wizlet",
  /** The site's own address, without a trailing slash. */
  url: envUrl || "http://localhost:3000",
  tagline: "A few new words a day, right on your home screen",
  description:
    "Wizlet puts new words in the language you're learning on your home screen, with spaced-repetition reviews, quick quizzes and a daily set of fascinating facts. Korean, Japanese, Spanish, French, Chinese, Russian, Italian and English.",
  /** The Android package, so the store link works before the listing is live. */
  androidPackage: "com.wizlet.app",
  /** TODO: who runs Wizlet, as it should appear in the legal pages. */
  operator: "[Your name or company]",
  /** TODO: where people can reach you (also required on the Play listing). */
  contactEmail: "[support email]",
  /** TODO: the country whose laws govern the terms. */
  governingLaw: "[your country]",
  /** Shown on the legal pages; change when you change them. */
  legalUpdated: "December 17, 2026",
} as const;

export const playStoreUrl = `https://play.google.com/store/apps/details?id=${site.androidPackage}`;

/** The pages listed in the footer and the sitemap. */
export const legalPages = [
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/terms-and-conditions", label: "Terms & Conditions" },
  { href: "/delete-account", label: "Delete your account" },
  { href: "/support", label: "Support" },
] as const;

/** Languages Wizlet teaches (the app's TrackLanguages / language_samples). */
export const languages = [
  { code: "ko", name: "Korean", native: "한국어" },
  { code: "ja", name: "Japanese", native: "日本語" },
  { code: "es", name: "Spanish", native: "Español" },
  { code: "fr", name: "French", native: "Français" },
  { code: "zh", name: "Chinese", native: "中文" },
  { code: "ru", name: "Russian", native: "Русский" },
  { code: "it", name: "Italian", native: "Italiano" },
  { code: "en", name: "English", native: "English" },
] as const;

/** Daily fact topics (the backend's fact_topics seed). */
export const factTopics = [
  "Space",
  "Earth & Geography",
  "History",
  "Animals",
  "Human Body",
  "Science",
  "Technology",
  "Inventions",
  "Oceans",
  "Food",
  "Art & Music",
  "Languages & Words",
  "Ancient Civilizations",
  "Sports",
  "Psychology",
  "Mathematics",
] as const;
