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
| `/careers` | Join Our Team, current openings, Apply Now (email) |
| `/team` | Chennai (7) and Trichy (21) teams, shown separately |
| `/press` | Press list + newsletter |
| `/our-works` | Project grid with descriptions; each opens a gallery with project details |
| `/contact` | Office maps, contact details, enquiry form |
| `/start-a-project` | Project brief form |

The intro plays only on a fresh load of `/`.

## Enquiries

There is no backend. The forms open the visitor's email app with a message to
`admin@pgsgreen.in` already written; the visitor presses send there.

## Content

All content is in `src/data.js`. Contact details come from `CONTACTS.pdf`; project facts from
the text files in the practice's December 2026 archive. Do not add facts the practice has not
supplied.

- Projects: `public/assets/works/<id>/cover.jpg` plus `1.jpg` to `<images>.jpg`.
- Team: `public/assets/team/` (Trichy) and `public/assets/team/chennai/`.

### Vacancies

Edit `src/content/vacancies.json`, which can be done on GitHub in the browser. The site
redeploys after the file is saved. Set `status` to `closed` to hide a vacancy.

```json
[
  {
    "status": "open",
    "position": "Junior Architect",
    "location": "Trichy",
    "type": "Full time",
    "description": "One or two sentences about the role.",
    "eligibility": ["B.Arch.", "0 to 2 years of experience"]
  }
]
```

### Images

Publish only web-size, watermarked files (1280px or smaller). Never commit original
photographs or drawings: everything in this repository should be treated as public.

## Tests

`npm test` covers leftover placeholders and missing images.
