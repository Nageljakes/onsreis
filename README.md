# 🌻 Sunbloom — Claudia's Pregnancy Companion

A warm, private, **offline-first** pregnancy companion Progressive Web App, made for an iPhone in Pretoria, South Africa. Botanical sunflower theme, English / Afrikaans, and no accounts or cloud — everything lives on the device.

**Live:** https://nageljakes.github.io/onsreis/ (once GitHub Pages is enabled — see below)

## Features

| Tab | What's inside |
| --- | --- |
| **Today** | Greeting by name, gestational age (weeks + days) from LMP or EDD, trimester, days to go, progress ring. Baby-size visualiser for weeks 4–40 (sunflower seed at week 5 → watermelon at 40) with length & weight, Claudia's growing sunflower (seed → sprout → stalk → bud → full bloom), a week scrubber, hydration + prenatal supplement check-off with petal confetti. |
| **Learn** | Week-by-week guide (baby, body, comfort tip, clinical context), research library with WHO / ACOG / RCOG / SA NDoH citation badges and PubMed deep-links, and a "When to seek immediate care" red-flags card. |
| **Journal** | Diary entries auto-tagged "Week X, Day Y", guided prompts, bump & sonar photos (compressed on-device to ≤ 1200 px), gallery. |
| **Tools** | Symptoms, mood & vitals log with BP trend chart and high-BP warnings, sunflower kick counter, 5-1-1 contraction timer, appointments + SA antenatal milestones + "questions for next visit", checklists (first clinic visit, hospital bag, birth preferences). |
| **Pretoria Care** | Searchable, filterable directory of Tshwane clinics, public hospitals, private & midwife options and SA national support (MomConnect, EMS) with tap-to-call and Google Maps directions, a state-clinic packing guide, and your own care-team contacts. |
| **Settings** | Name, dates, theme (Sunlit / Evening Garden / System), EN / AF, backup to `.json` (share sheet → iCloud Drive / WhatsApp), restore, printable clinic summary, start fresh. |

## Tech

Vite · React 19 · TypeScript · Tailwind CSS v4 · Lucide icons · IndexedDB (`idb`) · `vite-plugin-pwa` (Workbox service worker). Fonts are self-hosted so the app works fully offline. Hash routing and a relative `base: './'` make it work from any GitHub Pages sub-path.

## Develop

```bash
npm install
npm run dev        # local dev server
npm run build      # type-check + production build into dist/
npm run preview    # serve dist/ locally
npm run icons      # regenerate the sunflower icon set in public/
```

## Deploy to GitHub Pages

1. Push to `main`.
2. In the repo on GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. The workflow in `.github/workflows/deploy.yml` builds and publishes `dist/` on every push to `main`.

## Install on iPhone

1. Open the live URL in **Safari**.
2. Tap **Share** → **Add to Home Screen** → **Add**.
3. Open Sunbloom from the sunflower icon. After the first open it works without signal — handy in clinic waiting rooms.

## Your data

- Stored only in this browser's IndexedDB on the device. Nothing is sent anywhere.
- **Back up regularly:** Settings → Export backup, then save to iCloud Drive / Files or send to yourself on WhatsApp. Restore from the same screen.
- Deleting the Home Screen app or clearing Safari website data deletes the data — keep a backup.

## Accuracy & disclaimer

Clinic addresses, phone numbers and hours were compiled for convenience and can change — phone to confirm before visiting. Size comparisons and measurements are population averages.

Sunbloom offers general education only and does **not** replace your midwife, clinic sister or doctor. If something feels wrong, seek care. In an emergency call **112** (mobile) or **10177**.
