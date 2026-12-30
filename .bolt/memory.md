# Project memory

## Product intent & audience

- "Apps" page showcasing multiple apps in a card grid with previews, actions, and a support section.
- Known apps: Moodly (coming soon), plus Restaurant Week and Weather Wardrobe (shipped).
- Site is a portfolio for "KD Designs — Indie app developer."

## Brand personality & voice

- Production-quality, polished, non-cookie-cutter presentation.

## Visual design & UX direction

- Apps page layout: centered header, four-card grid, per-card preview panels, action buttons, support section below.
- Established modal/popup pattern: shared visual styling across popups (iOS vote popup, Moodly Google Play notify popup, new feedback popup), typically with email input, submit, and confirmation state ("You're on the list!").
- Feedback popup (opened from apps page support line): wider layout, shows the two shipped apps (Restaurant Week, Weather Wardrobe) with their card images; under each, two actions — "Leave a 5 star review on Google Play" and "Take a 5 minute feedback survey" — reusing the same links as the app cards. Responsive sizing.
- Tuned aesthetic: compact header, balanced card proportions, refined spacing, softer borders, understated support panel.
- Warm off-white theme color (`#fffdfb`) set for mobile browser chrome.
- Favicon: simple "KD" monogram.
- Site-wide shared footer, centered: nav links About, Apps, Contact (Restaurant Week deliberately excluded) with an Instagram icon link beneath (instagram.com/made.by.kd.designs, opens externally). Footer reuses site fonts, colors, spacing, hover effects.
- Shared layout wraps all routes — place global UI (like the footer) there for consistency.
- Stack: Vite + React, Tailwind CSS, Lucide React icons, `@/` path alias → `src/`.

## Decisions, constraints & rationale

- Moodly's Google Play button replaced with "Coming soon to Google Play" opening the styled notify popup; other apps keep normal Google Play links.
- Google Play waitlist stored in a database table (email + app name) reusable by other apps; Moodly popup submissions not yet wired to an email alert — only contact form and iOS votes trigger alerts.
- SEO/social metadata completed: exact title "KD Designs - Indie app creator" (hyphen, not em dash), meta description, OG tags, favicon, custom social share image.
- Social share image generated at build time from app-images folder; adding/changing app cards regenerates it on next build. Working-directory resolution bug fixed (paths resolve from project root).
- Apps page support line "Or follow me on Instagram or share your feedback" now links: Instagram → profile URL; "feedback" → the new feedback popup (Moodly excluded since still coming soon).
- See `.bolt/prompt` for standing stack and design instructions.

## Open questions & assumptions

- Whether the Moodly waitlist should also trigger the per-signup email notification (user hasn't confirmed).
- Possibility of extending the "coming soon" popup pattern and adding Moodly to the feedback popup once launched.
- User should confirm the generated share image looks as expected on first deploy.
- Footer may later need more links (e.g. legal, more socials) as content is finalized.