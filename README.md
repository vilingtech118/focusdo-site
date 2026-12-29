# Matrio — website

Public site for the Matrio iPhone app: landing page, privacy policy and support.
Plain HTML/CSS/JS, served by GitHub Pages. No build step, no tracking.

- `index.html` — landing page
- `privacy.html` — privacy policy (App Store “Privacy Policy URL”)
- `support.html` — FAQ + contact (App Store “Support URL”)
- `changelog.html` — release notes, fed by `assets/changelog.json`
- `assets/site.js` — language (en / fr / zh-Hans), theme and app icon choice, screenshots, contact
- `assets/style.css` — one colour block per app theme; bump `?v=` in the pages when it or `site.js` changes
- `assets/shots/<lang>-<theme>-<tab>.webp` — app screenshots; `assets/icons/` — app icon styles
- `preview/` — redirects to the pages above (old preview address)

**Contact address:** set `CONTACT.email` at the top of `assets/site.js`; every page picks it up.

Preview locally: `python3 -m http.server` then open http://localhost:8000.
