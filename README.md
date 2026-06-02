# CHAFFEINE

Luxury beverage and specialty food brand — nine product collections, each with its own cinematic launch experience.

Built with **Next.js**, **Notion CMS**, and a **Cursor Canvas** design spec.

## Stack

- Next.js App Router + TypeScript + Tailwind CSS v4
- Notion (`@notionhq/client`) with ISR + on-demand revalidation
- GSAP ScrollTrigger + Lenis smooth scroll
- React Three Fiber for Tier A 3D (Signature, Matcha, Builder, Cookies)

## Notion workspace

Hub page: [CHAFFEINE on Notion](https://www.notion.so/37333ba84d8181df9833e0ee08f541ba)

| Database | ID |
|----------|-----|
| Collections | `60be5239-1af1-4454-81ad-dce64b7d997b` |
| Products | `cfd041b2-2a2e-47da-8396-d53545ba9caf` |
| Ingredients | `32e134a1-f131-404d-aa3c-41e2a320e996` |
| Design Tokens | `dcc70e4b-d49b-42f0-8f6e-d89f26ac57de` |

## Design canvas

Open the ecosystem design spec beside chat:

[chaffeine-ecosystem-design.canvas.tsx](/Users/jorgealbertocuba/.cursor/projects/Users-jorgealbertocuba-Documents-chaffeine/canvases/chaffeine-ecosystem-design.canvas.tsx)

## Getting started

```bash
cp .env.example .env.local
# Add NOTION_API_KEY from https://www.notion.so/my-integrations
# Share the CHAFFEINE hub page with your integration

npm install
npm run dev
```

Without `NOTION_API_KEY`, the site runs from `src/lib/data/seed.ts` (full catalog).

## Routes

| Route | Description |
|-------|-------------|
| `/` | Ecosystem hub — scroll reel of 9 collections |
| `/collections/[slug]` | Collection launch page + scroll story + products |
| `/builder` | Custom frappuccino 3D configurator |

Collection slugs: `signature-frappuccinos`, `matcha`, `iced-lattes`, `smoothies`, `detox`, `focaccia-paninis`, `premium-salads`, `ny-cookies`

## Revalidation

```bash
curl -X POST "http://localhost:3000/api/revalidate?secret=YOUR_REVALIDATE_SECRET"
```

## Project structure

```
src/
  app/                 # Pages & API
  components/          # UI, scroll, 3D, builder
  lib/
    data/seed.ts       # Local CMS fallback
    notion/            # Notion client & mappers
    themes/            # Collection CSS variables
```
