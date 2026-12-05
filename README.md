# PGSA — Emergent build, recreated

A faithful recreation of the site the client approved:
<https://pgs-architecture--3jq4fgw9.preview.emergentagent.com/>

Rebuilt from the deployed bundle (markup, Tailwind classes, copy, motion timings and
assets all match the original). Vite + React instead of Create React App; everything else
is one-to-one.

## Run

```bash
npm install
npm run dev     # http://localhost:5178
npm run build   # dist/
```

## Routes

| Path | Page |
| --- | --- |
| `/` | Home — intro sequence (logo → founder quote) then the one-screen hero |
| `/about` | About us, marquee, services, testimonials, newsletter |
| `/people` | Founder (Ar. P.G. Sivakumar) |
| `/people/key-people` | Ar P.S. Ganesh, Ar Varshini Thondaiman |
| `/team` | Trichy studio — 21 portraits with names and roles |
| `/press` | Press list + newsletter |
| `/our-works` | Project grid with lightbox + marquee |
| `/contact` | Office maps, contact details, enquiry form |
| `/start-a-project` | Project brief form |
| `/admin` | Lead inbox (password posted as `X-Admin-Key`) |

The intro plays only on a fresh load of `/`.

## Backend

The forms POST to `/leads`, `/newsletter` and read `/admin/leads`, `/admin/subscribers`.
The base URL comes from `VITE_API_BASE` and falls back to the Emergent preview API — see
`.env.example`. Point it at the real backend before going live.

## Content still to fill in

`src/data.js` holds every placeholder the original carries in square brackets: phone,
WhatsApp, email, office addresses, office hours, client testimonials and the third press
entry.

## Team portraits

`/team` uses the practice's own black-and-white portrait set (`PGSA/WEBSITE_BW/TRICHY/`,
1000x1334 originals), resized to 640px and stored in `public/assets/team/`. Names, "Ar."
and "Er." prefixes and roles come from `pgsa-web/src/content/team.ts`.

Twenty-one members, all Trichy. Number 12 is missing from the archive. Ar. P.G. Sivakumar
(01) is left out of the grid because he has his own page at `/people`. The Chennai and
branch-office staff have no usable photographs — only 100x100 thumbnails under
`PGSA-WEBSITE/images/100/`. Ar. Varshini Thondaiman has no headshot at all.
