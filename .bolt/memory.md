# Project memory

## Product intent & audience

- "Apps" page showcasing multiple apps in a card grid with previews, actions, and a support section.
- Known apps: Moodly, plus Restaurant Week and Weather Wardrobe.
- App names/descriptions/images were placeholders; real content is being applied by the user over time.
- Site is a portfolio for "KD Designs — Indie app developer."

## Brand personality & voice

- Production-quality, polished, non-cookie-cutter presentation.

## Visual design & UX direction

- Apps page layout: centered header, four-card grid, per-card preview panels, action buttons, support section below.
- Established modal/popup pattern: shared visual styling across popups (e.g. iOS vote popup, Moodly Google Play notify popup) with email input, submit, and confirmation state ("You're on the list!").
- Tuned aesthetic: compact header, balanced card proportions, refined spacing, softer borders, understated support panel.
- Warm off-white theme color (`#fffdfb`) set for mobile browser chrome.
- Stack: Vite + React, Tailwind CSS, Lucide React icons, `@/` path alias → `src/`.

## Decisions, constraints & rationale

- Moodly's "Get it on Google Play" button replaced with "Coming soon to Google Play"; clicking opens the styled notify popup instead of linking out.
- Google Play waitlist stored in a database table (email + app name) so other apps can reuse the pattern.
- Other apps keep normal Google Play links.
- Email notifications exist for new waitlist rows, but Moodly popup submissions are not yet wired to an email alert — only the contact form and iOS votes triggers are covered.
- SEO/social metadata currently minimal: title set ("KD Designs — Indie app developer"), theme color set, Twitter card set to summary_large_image; missing meta description, Open Graph tags, and a favicon; social share image is a Bolt placeholder. Proposed adding description, OG tags, favicon, and a custom share image (pending user confirmation).

## Open questions & assumptions

- Whether the Moodly waitlist should also trigger the per-signup email notification to the owner (user hasn't confirmed).
- Possibility of extending the "coming soon" popup pattern to other apps pending launch.
- Whether to proceed with adding meta description, Open Graph tags, favicon, and a custom social share image.