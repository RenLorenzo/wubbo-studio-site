# Wubbo Studio: sales site

A landing page that sells the pipeline through a Whop store.

- **Stack:** Next.js 16 (App Router), Tailwind CSS 4, shadcn/ui (Base UI), Motion and lucide icons.
- **Font:** Open Runde, via @fontsource.
- **Output:** a static export, so it runs on any static host.

**Connecting Whop, step by step: see [WHOP_SETUP.md](WHOP_SETUP.md).**

## Edit the settings

Everything you change lives in **`src/config/site.ts`**:

| Setting | What it does |
|---|---|
| `whopCheckoutUrl` | **Your Whop checkout link.** Get it from Whop → your product → Checkout links. Every buy button opens it. |
| `whopStoreUrl` | Fallback used when the checkout link is empty. |
| `loginUrl` | Where the "Log in" button points (whop.com). |
| `price` / `compareAt` / `priceNote` | The price shown on the page. Keep it the same as the Whop plan. |
| `offerEnds` | A **real** sale deadline (ISO date). It shows a countdown and hides itself once the date passes. |
| `results` | Your real channel numbers. When it's empty, that row is hidden. |
| `termsUrl`, `privacyUrl`, `refundUrl`, `supportEmail` | Footer links. Each shows only once filled in. |
| `url` | Your live domain, used for link previews. |

## Run it

Start the dev server, then open http://localhost:3000:

```powershell
npm install
```

```powershell
npm run dev
```

## Publish it

```powershell
npm run build
```

This writes the finished site to **`out/`**.
- **Netlify:** drag the `out` folder onto app.netlify.com/drop.
- **Vercel / Cloudflare Pages:** import this folder; the build command is `npm run build`.

## Where things are

- `src/app/page.tsx`: the page, one section after another.
- `src/components/site/*`:
  - nav, hero, video-wall, examples, **journey** (the scroll story of one real short), full-short, studio, pipeline, compare, crew, included, pricing, faq, closing (results, final CTA, footer), buy-bar
  - helpers: `motion-bits` (scroll progress, count-up, word reveal, tilt-in, parallax), `reveal`, `section`, `buy`, `countdown`, `before-after`, `caption-demo`
- `src/data/vo.json`: waveform peaks and word times for the voice-over player in the journey.
- `src/components/ui/*`: the shadcn components.
- `public/renders/`: transparent 3D renders of Wubbo and the cast from Blender (hero, crew portraits, group, props).
- `public/media/hq/`: 10-second openings of the newest film-look shorts (720×1280, with sound). `public/media/full-short.mp4` is one whole short.
- `public/wall/`: 16 muted 2.6-second moments for the video wall.
- `public/journey/`: real files from "Every Pet Is Invisible": staging stills, review strip, preview, voice-over clip and the final.
- `public/stills/`: before/after pairs for the film look, plus the review strip.
- `public/board/`: shot-board thumbnails.

The numbers on the page (8 agents, 455 props and so on) are in `facts` in `src/config/site.ts`. They were counted from the repo on 2026-11-28.
