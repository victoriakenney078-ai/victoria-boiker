export type MetaArtwork = {
  id: string;
  title: string;
  price: number;
};

type MetaParams = Record<string, string | number | string[]>;

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
  }
}

const recent = new Map<string, number>();

function pixelId() {
  const id = process.env.NEXT_PUBLIC_META_PIXEL_ID?.trim() ?? "";
  return /^\d{5,20}$/.test(id) ? id : "";
}

export function metaPixelId() {
  return pixelId();
}

function track(event: string, params: MetaParams) {
  if (typeof window === "undefined" || !pixelId()) return;
  const key = `${event}:${JSON.stringify(params)}`;
  const send = () => {
    if (typeof window.fbq !== "function") return false;
    const now = Date.now();
    if (now - (recent.get(key) ?? 0) < 800) return true;
    recent.set(key, now);
    window.fbq("track", event, params);
    return true;
  };
  if (send()) return;
  let tries = 0;
  const timer = window.setInterval(() => {
    tries += 1;
    if (send() || tries > 24) window.clearInterval(timer);
  }, 250);
}

function product(work: MetaArtwork, extra?: MetaParams): MetaParams {
  return {
    content_ids: [work.id],
    content_name: work.title,
    content_type: "product",
    value: work.price,
    currency: "EUR",
    ...extra,
  };
}

export function trackViewContent(work: MetaArtwork) {
  track("ViewContent", product(work));
}

export function trackAddToCart(work: MetaArtwork) {
  track("AddToCart", product(work));
}

export function trackInitiateCheckout(works: MetaArtwork[], value: number) {
  if (works.length === 0) return;
  track("InitiateCheckout", {
    content_ids: works.map((work) => work.id),
    content_name: works.map((work) => work.title).join(", "),
    content_type: "product",
    num_items: works.length,
    value,
    currency: "EUR",
  });
}

export function trackLead(works: MetaArtwork[], source: "viewing" | "invoice", value: number) {
  track("Lead", {
    content_ids: works.map((work) => work.id),
    content_name: works.map((work) => work.title).join(", ") || source,
    content_type: "product",
    content_category: source,
    value,
    currency: "EUR",
  });
}
