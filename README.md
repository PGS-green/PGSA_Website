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
| `/about` | About us, marquee, services, newsletter |
| `/people` | Founder (Ar. P.G. Sivakumar) |
| `/people/key-people` | Ar P.S. Ganesh, Ar Varshini Thondaiman |
| `/team` | Chennai (7) and Trichy (21) teams, shown separately |
| `/press` | Press list + newsletter |
| `/our-works` | Project grid with descriptions; each opens a gallery with project details |
| `/contact` | Office maps, contact details, enquiry form |
| `/start-a-project` | Project brief form |

The intro plays only on a fresh load of `/`.

## Enquiries

Every form posts to `/api/leads` (`api/leads.js`, a Vercel function), which emails the
enquiry to `admin@pgsgreen.in` through [Resend](https://resend.com). It needs
`RESEND_API_KEY` and `LEADS_FROM`; see `.env.example`. Until both are set, the forms tell the
visitor the enquiry was not sent and offer a pre-filled email and the studio phone number.

The former backends (the Emergent preview API and the Supabase project) no longer respond, so
the old `/admin` lead inbox has been removed.

## Content

All content is in `src/data.js`. Contact details come from `CONTACTS.pdf`; project facts from
the text files in the practice's December 2026 archive. Do not add facts the practice has not
supplied.

- Projects: `public/assets/works/<id>/cover.jpg` plus `1.jpg` to `<images>.jpg`.
- Team: `public/assets/team/` (Trichy) and `public/assets/team/chennai/`.

## Tests

`npm test` covers the enquiry function, leftover placeholders and missing images.
