# Sanjoy Sarkar — Field Record

A personal portfolio site styled as a field dossier — the working metaphor for someone who has spent seven years keeping IT and data systems running in public health and humanitarian programmes. Paper tones, a stamped ID card, an organisation "stamp" per posting, and a signal line that draws itself as you scroll the field record — built with plain HTML, CSS and JavaScript, no framework or build step.

## Design notes

- **Concept:** the whole site reads like a personal dossier — "Bulletins" instead of generic numbered sections, an ID-card-style hero built around the real headshot, and a rubber-stamp badge per employer in the timeline.
- **Type:** Fraunces (serif, editorial, warm) for headlines, IBM Plex Sans for body copy, IBM Plex Mono for labels, dates and stamps.
- **Colour:** warm paper background, deep ink text, marigold and teal accents, a muted brick red used sparingly for the stamp elements.
- **Signature detail:** the vertical thread running through the Field Record (Experience) section draws itself in as you scroll — a nod to signal/continuity, echoing the early-warning systems work. It's disabled automatically for visitors with reduced-motion preferences set.

## Before publishing

1. Confirm the CV file at `assets/Sanjoy_Sarkar_CV.pdf` is present and current (not included in this handoff — carry over your existing file).
2. Verify all dates, role titles and project descriptions.
3. Add quantified results to the Case Files section only where they can be supported.

## Local preview

Open `index.html` directly, or run:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Deployment: GitHub Pages

1. Replace the contents of your `sanjoy-portfolio` repository root with these files (keep your existing `assets/Sanjoy_Sarkar_CV.pdf`).
2. Commit and push to `main`.
3. Confirm **Settings → Pages** is still set to deploy from `main` / `/root`.
4. GitHub Pages will republish automatically at your existing `github.io` address.

## Alternative deployment: Netlify

Drag this folder into Netlify's manual deploy interface, or connect the GitHub repository for automatic deploys on push.
