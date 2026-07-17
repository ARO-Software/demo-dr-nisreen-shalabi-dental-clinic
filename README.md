# عيادة الدكتورة نسرين الشلبي — Demo Site

| | |
|---|---|
| **Business** | عيادة الدكتورة نسرين الشلبي (Dr. Nisreen Shalabi Dental Clinic) |
| **Category** | Dental clinic |
| **Pitch type** | `site` |
| **Locale** | `ar` — Arabic-first, full RTL |
| **Build date** | 2026-07-17 |
| **Demo URL** | https://aro-software.github.io/demo-dr-nisreen-shalabi-dental-clinic/ |

Amman, Jordan · مجمع النبر، بجانب مجدي مول، الطابق الرابع، شارع الجامعة
Open daily 9:00–17:00 (all seven days, including Friday) · +962 7 9747 0787

## Contents

```
index.html      single page — hero · about · services · team · hours+map · contact
styles.css      design tokens + all layout (mobile-first, logical properties for RTL)
main.js         deferred — clinic-clock status, hours dial, scroll reveal, sticky header
assets/
  photo-1.jpg   clinic team, lounge   (approved)
  photo-2.jpg   two staff, treatment room (approved)
```

Static, single page, no backend, no build step. Deploy: GitHub Pages, `main` branch, root.

## Design notes

- **Art direction** — blush (`#F4DED7`) and deep plum (`#2B2130`) with a rose accent (`#B0605C`);
  warm and reassuring rather than clinical-cold, suited to a female-led family practice.
- **Type** — Amiri (classical Naskh) for the wordmark, headlines and pull quotes; IBM Plex Sans
  Arabic for body and UI. Line-height 1.85 throughout.
- **Motif** — a Levantine arch, repeated as the logotype tile, the hero backdrop, the team photo
  frame, and the service-card tab.
- **Signature** — the hours card: an SVG dial drawing the 9→5 window plus a seven-day list where
  today is highlighted live from `Asia/Amman` time. The clinic's real differentiator is being open
  every day, Friday included, so the hours section carries it.
- **Logotype** — generated in HTML/CSS (no logo file was supplied): an arch tile carrying a Naskh
  «ن», locked up with «د. نسرين الشلبي».

## Constraints honoured

- Only `assets/photo-1.jpg` and `assets/photo-2.jpg` are used. No hotlinked or stock imagery.
  Other Google photos were rejected for patient-privacy reasons and must not be reintroduced.
- Both photos are staff, framed as «فريق العيادة» — not presented as interiors.
- No prices are quoted anywhere.
- Every booking CTA points to `https://wa.me/962797470787` with an Arabic prefilled message.
- No trackers, no analytics, no cookie banner, no localStorage.
- `prefers-reduced-motion: reduce` disables all motion and reveals content.

---

Demo by ARO Solutions
