# Athletic Performance Intelligence: developer handoff

Static single-page marketing site. No build step.

## Files
- `index.html`: the whole page: markup, inline styles, a small `<style>` block (responsive rules, keyframes) and the page logic (`class Component`) at the bottom.
- `support.js`: runtime that renders `index.html` in the browser. It must sit next to `index.html`. Do not edit.
- `assets/`: 17 images used by the page (logo, section backgrounds, hero photo, diagrams, wearable logos). Paths are relative.

## Run locally
1. Unzip and keep the folder structure.
2. Serve the folder over HTTP and open it:
   ```
   python3 -m http.server 8000
   ```
   then open http://localhost:8000
   Opening `index.html` directly from disk may also work, but some browsers block it.
3. Deploy: upload the folder contents as-is to any static host (GitHub Pages, Netlify, S3). `index.html` must be at the root.

## External dependencies (internet required)
| Dependency | Used for | Loaded from |
|---|---|---|
| React 18.3.1, ReactDOM 18.3.1 | page runtime | unpkg.com (loaded by `support.js`) |
| Babel standalone 7.29.0 | compiles the logic block in the browser | unpkg.com (loaded by `support.js`) |
| Schibsted Grotesk (400 to 800) | all text | Google Fonts |

For production, self-host these three or precompile the page. The current setup compiles in the browser on every load.

## External services and links
- **Contact form** (nav "Lets connect" and footer "Contact Us"): no backend. Submit opens the visitor's email app addressed to hello@flolabs.com (`contactSubmit` in the logic block). Replace with a form endpoint.
- **Careers link** (footer): `/careers` (`careers/index.html`), a static page listing this venture's internships; each Apply button goes to https://www.flolabs.international/internships/<slug>.
- **Privacy policy** (footer): `/privacy` (`privacy/index.html`), a static page. Change the effective date when the text changes.
- **Consumer health data privacy policy** (footer): `/health-data-privacy` (`health-data-privacy/index.html`), a static page. Washington law (RCW 19.373.020) requires its own link on the home page, so keep it there. Update it together with `/privacy`.
- **Outbound links** (new tab): flobrain.ai, caipo.ai, moodchanger.ai, and the FloLabs ecosystem and social links in the footer.

## Notes
- Mobile layout applies at 700px wide and under (media queries in the top `<style>` block).
- Light and dark themes follow the visitor's system setting. The page has `defaultTheme` and `animations` props.
- The `comingSoon` array in the logic block is unused (that section was removed). Its 12 images are not included. It can be deleted.
- The tab title is "Athletic Performance Intelligence".
