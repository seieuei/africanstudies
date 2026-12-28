# Африканистика · africanstudies.eu

Static site for the BA in African Studies at Sofia University, Faculty of Classical and Modern Philology.

This repository is only that programme.

Upload the files themselves into the document root of `https://africanstudies.eu`. Do not put them in an extra subfolder.

If an older copy is already on the server, replace leftover folders and files so the current pages open: `programa.html`, `plan.html`, `razpis.html`, `rektorat.html`, `ekip.html`, `priem.html`, `kariera.html`, `mosaic.html`, `kontakt.html`, `assets/`, `maps/`, and `mosaic/`. The `.htaccess` file sends earlier addresses to these pages, keeps `https://africanstudies.eu` as the only host, and maps `/en` and `/fr` to the same pages with the matching language.

## What is in this copy

- Weekly timetable, winter semester 2026–2027, years I–IV, from the schedule of 2 October 2026.
- First-floor plan of the Rectorate (`maps/rectorate-first-floor.jpg` and the PDF), with room search in Bulgarian, English and French. “You are here” is a wayfinding mark on the drawing, not the programme office.
- Programme, curriculum, team, admissions, careers, African Mosaic, contact.
- Bulgarian, English and French, switched in the header. The choice stays in the browser. Shared links can use `?lang=en` or `?lang=fr`. An unsupported language code in the address or in stored browser data falls back to Bulgarian.
- Light and dark mode. The choice stays in the browser.
- `sitemap.xml` and `robots.txt` for the current pages.

Plain HTML, CSS and JavaScript. No build step. Asset links use `?v=20261228e` so a new upload is not held by an old cache.
