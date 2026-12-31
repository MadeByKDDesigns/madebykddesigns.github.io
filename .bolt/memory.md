# Project memory

## Product intent & audience

- "Apps" page showcasing multiple apps in a card grid with previews, actions, and a support section.
- Known apps: Moodly (coming soon), plus Restaurant Week and Weather Wardrobe (shipped).
- Site is a portfolio for "KD Designs — Indie app developer."
- Shipped apps have live web URLs; Restaurant Week lives at `https://madebykddesigns.github.io/chicago-restaurant-week/`.

## Brand personality & voice

- Production-quality, polished, non-cookie-cutter presentation.

## Visual design & UX direction

- Apps page layout: centered header, four-card grid, per-card preview panels, action buttons, support section below.
- Established modal/popup pattern: shared visual styling across popups (iOS vote popup, Moodly Google Play notify popup, feedback popup), typically with email input, submit, and confirmation state ("You're on the list!").
- Feedback popup: wider layout, shows the two shipped apps with their card images; each app has two actions. Actions are large black rectangular buttons with rounded corners, white text, subtle hover movement.
- Modal centering: overlay must fill the viewport with flex centering so popups appear centered in the window (fixed earlier top-left rendering bug).
- Tuned aesthetic: compact header, balanced card proportions, refined spacing, softer borders, understated support panel.
- Warm off-white theme color (`#fffdfb`) set for mobile browser chrome.
- Favicon: simple "KD" monogram.
- Site-wide shared footer, centered: nav links About, Apps, Contact with an Instagram icon link beneath (instagram.com/made.by.kd.designs, opens externally). Footer reuses site fonts, colors, spacing, hover effects.
- Shared layout wraps all routes — place global UI (like the footer) there for consistency.
- Menu navigation pattern: menu items may be internal routes or external links opening in a new tab while keeping identical menu styling.
- Stack: Vite + React, Tailwind CSS, Lucide React icons, `@/` path alias → `src/`.

## Decisions, constraints & rationale

- Moodly's Google Play button replaced with "Coming soon to Google Play" opening the styled notify popup; other apps keep normal Google Play links.
- Google Play waitlist stored in a database table (email + app name) reusable by other apps; Moodly popup submissions not yet wired to an email alert — only contact form and iOS votes trigger alerts.
- SEO/social metadata completed: exact title "KD Designs - Indie app creator" (hyphen, not em dash), meta description, OG tags, favicon, custom social share image.
- Social share image generated at build time from app-images folder; adding/changing app cards regenerates it on next build. Working-directory resolution bug fixed.
- Support line links: Instagram → profile URL; "feedback" → the feedback popup (Moodly excluded since still coming soon). Feedback popup actions reuse the same Google Play review / survey links as the app cards.
- Restaurant Week menu tab changed from an internal route to the external app URL, opening in a new tab.
- See `.bolt/prompt` for standing stack and design instructions.

## Open questions & assumptions

- Whether the Moodly waitlist should also trigger the per-signup email notification (user hasn't confirmed).
- Extending the "coming soon" popup pattern and adding Moodly to the feedback popup once launched.
- User should confirm the generated share image looks as expected on first deploy.
- Footer may later need more links (e.g. legal, more socials) as content is finalized.
- Whether Weather Wardrobe should also get a direct external app link in the menu for consistency.