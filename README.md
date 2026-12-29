# Африканистика · africanstudies.eu

Static site for the BA in African Studies at Sofia University, Faculty of Classical and Modern Philology.

This repository is only that programme.

Upload the files themselves into the document root of `https://africanstudies.eu`. Do not put them in an extra subfolder.

If an older copy is already on the server, replace leftover folders and files so the current pages open: `programa.html`, `plan.html`, `razpis.html`, `rektorat.html`, `ekip.html`, `priem.html`, `sabitiya.html`, `vaprosi.html`, `kariera.html`, `mosaic.html`, `kontakt.html`, `en/`, `fr/`, `assets/`, `maps/`, `mosaic/`, `events/`, and `photos/`. The `.htaccess` file sends earlier addresses to these pages, keeps `https://africanstudies.eu` as the only host, and redirects old `?lang=` URLs to the static English and French pages.

## What is in this copy

- Weekly timetable, winter semester 2026–2027, years I–IV, from the schedule of 2 October 2026.
- First-floor plan of the Rectorate (`maps/rectorate-first-floor.jpg` and the PDF), with room search in Bulgarian, English and French. “You are here” is a wayfinding mark on the drawing, not the programme office.
- Programme, curriculum, team, admissions, events, FAQ, careers, African Mosaic, contact.
- Bulgarian pages are at the site root. English pages are under `/en/` and French pages under `/fr/`. The language switcher links to those static pages. Old `?lang=en` and `?lang=fr` addresses redirect to the matching static page.
- After editing copy or the renderer, run `node tools/prerender.mjs` and upload the generated HTML. The live site does not need Node.
- Light and dark mode. The choice stays in the browser.
- `sitemap.xml` and `robots.txt` for the current pages.

Plain HTML, CSS and JavaScript. SiteGround serves the committed static files. Asset links use `?v=20261229d` so a new upload is not held by an old cache.
