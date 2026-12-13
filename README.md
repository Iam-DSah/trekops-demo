# TrekOps demo

Frontend-only demo of TrekOps, office software for trekking and tour agencies in Nepal.
One page with two views:

- **Story page**: what TrekOps does, the agency pains, the inquiry-to-payroll flow, the Nepal-specific details and the founding-agency pilot.
- **Clickable demo**: a working app mock-up on sample data (today, inquiries, AI quote builder, bookings and trip checklist, trip costing, payments, crew pay, invoices) with a 10-step guided tour.

Everything runs in the browser. There is no backend and nothing is saved: all data is in `src/lib/data.ts`.

## Run it

Needs Node.js 20.9 or later.

```bash
npm install
npm run dev
```

Open http://localhost:3000. The demo and tour have their own links:

- `/#demo` opens the app on the Today screen
- `/#tour` opens the app and starts the guided tour
- `/#inquiries`, `/#quote`, `/#bookings`, `/#costing`, `/#payments`, `/#crew`, `/#invoices` open one screen

## Build a static site

```bash
npm run build   # static export in out/
npm run share   # build, then copy to share/ with relative asset paths
```

`share/` works from any folder on any static host (Netlify, GitHub Pages, S3, a claude.ai artifact). Next.js writes absolute `/_next/` paths; `scripts/prepare-share.mjs` moves the files to `assets/` and rewrites the paths.

## Where things are

| Path | What it holds |
| --- | --- |
| `src/lib/site.ts` | Product name, contact details, pilot terms, team line. **Edit before sharing**: the contact details are samples. |
| `src/lib/data.ts` | Sample agency, inquiries, quote itinerary and cost lines, bookings, trips, payments, crew, invoices. |
| `src/lib/format.ts` | Money formatting: `Rs 3,24,500` (lakh grouping) and `$1,790`. |
| `src/components/Site.tsx` | Switches between the story page and the demo from the URL hash. |
| `src/components/story/` | Story page sections, hero illustration and the small screen previews. |
| `src/components/demo/store.tsx` | All demo state (in memory) and actions: draft quote, send quote, take deposit, settle crew. |
| `src/components/demo/screens/` | One file per demo screen. |
| `src/components/demo/Tour.tsx` | Guided tour steps and the spotlight. |
| `src/app/globals.css` | Colours (light and dark), fonts, base styles. |

## Adding a backend later

1. Remove `output: "export"` from `next.config.ts` (static export can't run server code), and turn `cacheComponents` back on if you want it.
2. Replace the `useState` lists in `store.tsx` with data from your API or database. The shapes in `data.ts` (`Inquiry`, `Booking`, `Payment`, `Crew`, `Trip`, `Invoice`, `CostLine`) are a starting data model.
3. Wire the demo-only actions to real ones: the "Simulate Emma paying the deposit" button becomes a payment webhook, "Export for accountant" becomes a real export, reminders go out through WhatsApp or email.

This project uses Next.js 16.5. Its APIs differ from older versions: see `AGENTS.md` and the docs in `node_modules/next/dist/docs/`.

## Notes

- Rates (permits, flights, crew wages, exchange rate) are examples. Each agency would set its own.
- Fonts (Barlow, Barlow Semi Condensed) load from Google Fonts.
- Colours follow the viewer's light or dark setting.
