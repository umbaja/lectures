/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_API_URL?: string;
  /** Umami tracker script URL, e.g. https://analytics.example.com/script.js */
  readonly VITE_UMAMI_SRC?: string;
  /** Umami website ID (a UUID shown in Umami → Websites → Edit). */
  readonly VITE_UMAMI_WEBSITE_ID?: string;
  /** Comma-separated hostnames to measure (default: mooc.agri-tour.eu). */
  readonly VITE_UMAMI_DOMAINS?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
