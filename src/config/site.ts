// ─────────────────────────────────────────────────────────────
//  SITE SETTINGS: the only file you need to edit.
//  After editing, rebuild: `npm run build` (output goes to /out).
//  Empty strings are hidden on the page.
// ─────────────────────────────────────────────────────────────
export const site = {
  brand: "Wubbo Studio",
  url: "https://ecimortos.dev", // your live domain, e.g. "https://wubbostudio.com" (used for social previews)

  // WHOP ──────────────────────────────────────────────────────
  // Checkout link for the $19 plan. It sends buyers to /thanks after paying.
  // Buy buttons open it in an embedded checkout on this site; this URL is the no-JavaScript fallback.
  whopCheckoutUrl: "https://whop.com/checkout/ch_9VzCyztjAbI3Qn2/",
  whopCheckoutConfig: "ch_9VzCyztjAbI3Qn2", // same link, used by the embedded checkout
  whopAccountId: "biz_JVinOi0XvM65US", // for the Whop pixel (Whop dashboard → Websites)
  whopProductId: "prod_m8BHDerhrnXxw",
  whopPlanId: "plan_yWqy2HftZv4R8",
  // The Whop product page (gallery, FAQ, reviews).
  whopProductUrl: "https://whop.com/ecimortos/products/full-pipeline/",
  // Optional: your Whop store page (used when the checkout link is empty).
  whopStoreUrl: "https://whop.com/ecimortos/",
  // Buyers log in here to reach what they bought.
  loginUrl: "https://whop.com/ecimortos/exp_UtXm0IqmaDUaDY/app/",

  // PRICE ─────────────────────────────────────────────────────
  price: "$19",
  compareAt: "$23.75", // shown crossed out (matches the Whop product page)
  priceNote: "one-time",
  // A REAL sale deadline, e.g. "2026-12-05T23:59:00Z". "" = no countdown.
  offerEnds: "",
  offerText: "Launch price",
  // Only if you really offer one, e.g. "14-day money-back guarantee". "" = hidden.
  guarantee: "",

  // RESULTS ───────────────────────────────────────────────────
  // Real numbers only, e.g. { value: "1.2M", label: "views in 30 days" }.
  results: [] as { value: string; label: string }[],
  channelUrl: "",

  // LEGAL / SUPPORT ───────────────────────────────────────────
  supportEmail: "",
  termsUrl: "",
  privacyUrl: "/privacy",
  refundUrl: "/refund",
}

export const buyHref = site.whopCheckoutUrl || site.whopStoreUrl || "#pricing"
export const buyIsExternal = buyHref.startsWith("http")

// Percent saved vs. compareAt, e.g. 20 for $23.75 → $19. 0 when there's no compareAt.
const num = (s: string) => parseFloat(s.replace(/[^0-9.]/g, ""))
export const savePct = site.compareAt ? Math.round((1 - num(site.price) / num(site.compareAt)) * 100) : 0

// Facts about the pipeline, counted from the repo on 2026-11-28.
export const facts = {
  agents: 8,
  pipelineTools: 30,
  blenderTools: 165,
  characters: 29,
  props: 455,
  sets: 38,
  anims: 45,
  setups: 219,
}
