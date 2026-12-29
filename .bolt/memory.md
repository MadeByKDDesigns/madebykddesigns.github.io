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
- Favicon: simple "KD" monogram (chosen over a screenshot, unreadable at small sizes).
- Site-wide shared footer, centered: nav links About, Apps, Contact (Restaurant Week deliberately excluded) with an Instagram icon link beneath (profile: instagram.com/made.by.kd.designs, opens externally). Footer reuses site fonts, colors, spacing, and hover effects.
- There is a shared layout wrapping all routes — place global UI (like the footer) there for consistency.
- Stack: Vite + React, Tailwind CSS, Lucide React icons, `@/` path alias → `src/`.

## Decisions, constraints & rationale

- Moodly's "Get it on Google Play" button replaced with "Coming soon to Google Play"; clicking opens the styled notify popup instead of linking out.
- Google Play waitlist stored in a database table (email + app name) so other apps can reuse the pattern.
- Other apps keep normal Google Play links.
- Email notifications exist for new waitlist rows, but Moodly popup submissions are not yet wired to an email alert — only the contact form and iOS votes triggers are covered.
- SEO/social metadata completed: exact title "KD Designs - Indie app creator" (hyphen, not em dash), meta description, OG tags, favicon, and a custom social share image.
- Social share image is generated at build time by a build script that composes every image in the app-images folder into the share asset — adding/changing app cards regenerates it automatically on next build (not pulled from the live site). Script had a working-directory resolution bug that was fixed (paths resolve from project root, not scripts folder).
- Instagram is the only social link so far; handle is `made.by.kd.designs`.
- See `.bolt/prompt` for standing stack and design instructions.

## Open questions & assumptions

- Whether the Moodly waitlist should also trigger the per-signup email notification to the owner (user hasn't confirmed).
- Possibility of extending the "coming soon" popup pattern to other apps pending launch.
- User should confirm the generated share image looks as expected on first deploy.
- Footer may later need more links (e.g. Weather Wardrobe, legal, more socials) as content is finalized.