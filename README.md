# Farmly Kisan — Starter Website

**Smart Farming • Better Tomorrow**

This is a mobile-friendly static website starter containing:
- A dashboard and 36 separate feature pages
- Shared responsive CSS and JavaScript
- Hindi/English language toggle (preference saved in the browser)
- A crop directory with 300 crop/plant names and broad categories
- Working local calculators, expense tracker and crop reminders
- Clear notices where live data, AI, maps, accounts or transactions require a backend/API

## Run locally
Open `index.html` in a browser. For best results, run a local static server because the site loads JSON files using `fetch()`.

## Deploy on Cloudflare Pages using GitHub
1. Upload the complete contents of this folder to the root of a GitHub repository.
2. In Cloudflare Pages, connect that repository.
3. Framework preset: **None**.
4. Build command: leave blank.
5. Build output directory: `/` or `.` (repository root, depending on the dashboard UI).
6. Root directory: repository root.
7. Do not use `npx wrangler deploy` for this static Pages project.
8. Deploy.

## Important production work still required
This is a front-end starter, not a fully connected production system:
- Live weather: connect a weather provider through a server-side Worker/API.
- Live mandi rates: connect verified AGMARKNET/data.gov.in or e-NAM data; display source and update time.
- P FARMY / AI pest diagnosis: connect a vision model and a verified agriculture knowledge base; include uncertainty and safe escalation.
- Digital maps/satellite: connect a mapping/geospatial provider.
- Marketplace/community/admin: add secure accounts, server-side authorization, moderation and appropriate transaction safeguards.
- Crop profiles: the 300-entry directory currently lists names/categories only. Add region-specific practices from ICAR, KVK and state agriculture universities before giving field recommendations.

Never put API secrets, admin passwords or private keys in browser JavaScript, HTML or localStorage. Do not display simulated prices, weather or AI diagnoses as live results.

Founder & Developer: Piyush Srivastava
