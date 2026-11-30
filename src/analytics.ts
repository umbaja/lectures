/**
 * Cookie-free site analytics with Umami (https://umami.is).
 *
 * Enabled only when the build has both VITE_UMAMI_SRC (the tracker script URL,
 * e.g. https://<your-umami>/script.js) and VITE_UMAMI_WEBSITE_ID. Umami sets
 * no cookies and stores no personal data, so no consent banner is needed.
 *
 * The course is a single page whose URL does not change between lessons, so
 * automatic tracking is off and every lesson opened is sent as its own page
 * view (/m1-l1, /m1-l2, …). A few learning events are sent as Umami events.
 * Names and emails are never sent.
 */

type UmamiPayload = Record<string, unknown>;
interface Umami {
  track(payload?: UmamiPayload | ((props: UmamiPayload) => UmamiPayload)): void;
  track(eventName: string, data?: Record<string, string | number | boolean>): void;
}
declare global {
  interface Window {
    umami?: Umami;
  }
}

const SRC = import.meta.env.VITE_UMAMI_SRC;
const WEBSITE_ID = import.meta.env.VITE_UMAMI_WEBSITE_ID;
/** Only the public site is measured — not local development or previews. */
const DOMAINS = import.meta.env.VITE_UMAMI_DOMAINS ?? "mooc.agri-tour.eu";

const queue: Array<(u: Umami) => void> = [];
let lastView = "";

function run(fn: (u: Umami) => void) {
  if (!SRC || !WEBSITE_ID) return;
  if (window.umami) {
    try {
      fn(window.umami);
    } catch {
      /* analytics must never break the course */
    }
  } else queue.push(fn);
}

export function initAnalytics() {
  if (!SRC || !WEBSITE_ID) return;
  const s = document.createElement("script");
  s.defer = true;
  s.src = SRC;
  s.dataset.websiteId = WEBSITE_ID;
  s.dataset.autoTrack = "false";
  s.dataset.doNotTrack = "true";
  if (DOMAINS) s.dataset.domains = DOMAINS;
  s.addEventListener("load", () => {
    while (queue.length) run(queue.shift()!);
  });
  document.head.appendChild(s);
}

/** Record that a lesson (or the certificate page) was opened. Repeated renders of the same view are ignored. */
export function trackView(viewId: string, title: string) {
  if (!viewId || viewId === lastView) return;
  lastView = viewId;
  run((u) =>
    u.track((props) => ({
      ...props,
      url: `/${viewId}`,
      title: `${title} — AGRI-TOUR MOOC`,
    })),
  );
}

export function trackEvent(name: string, data?: Record<string, string | number | boolean>) {
  run((u) => u.track(name, data));
}
