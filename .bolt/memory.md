# Project memory

## Product intent & audience

- "Apps" page showcasing multiple apps in a card grid with previews, actions, and a support section.
- Known apps: Moodly, plus Restaurant Week and Weather Wardrobe.
- App names/descriptions/images were placeholders; real content is being applied by the user over time.

## Brand personality & voice

- Production-quality, polished, non-cookie-cutter presentation.

## Visual design & UX direction

- Apps page layout: centered header, four-card grid, per-card preview panels, action buttons, support section below.
- Established modal/popup pattern: shared visual styling across popups (e.g. iOS vote popup, now Moodly Google Play notify popup) with email input, submit, and confirmation state ("You're on the list!").
- Tuned aesthetic: compact header, balanced card proportions, refined spacing, softer borders, understated support panel.
- Stack: Vite + React, Tailwind CSS, Lucide React icons, `@/` path alias → `src/`.

## Decisions, constraints & rationale

- Moodly's "Get it on Google Play" button replaced with "Coming soon to Google Play"; clicking opens the styled notify popup instead of linking out.
- Google Play waitlist stored in a new database table (email + app name) so other apps can reuse the pattern.
- Other apps keep normal Google Play links.
- Email notifications exist for new waitlist rows (from the waitlist table), but the Moodly popup submissions are not yet wired to an email alert — only the contact form and iOS votes triggers are covered.

## Open questions & assumptions

- Whether the Moodly waitlist should also trigger the per-signup email notification to the owner (user hasn't confirmed).
- Possibility of extending the "coming soon" popup pattern to other apps pending launch.