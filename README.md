# FATE – Marketing Site (GitHub Pages)

This is a static landing page for the **FATE** mobile app (Expo / React Native).

## Quick start

1. Create a new repo on GitHub, e.g. `fate`.
2. Copy these files into the repo. Replace placeholders in `index.html` (store links, GitHub URL, and Open Graph image).
3. Add screenshots to `assets/screen-*.png` and a background to `assets/hero-bg.jpg`.
4. Commit and push to `main`.
5. In **Settings → Pages**, set:
   - **Source**: Deploy from branch
   - **Branch**: `main` / root (`/`)
6. Your site will be live at `https://<your-username>.github.io/<repo>/`.

### Custom domain (optional)
Add a `CNAME` file with your domain and point DNS (CNAME) to `<your-username>.github.io`.

### Local preview
Just open `index.html` in a browser. No build step needed.

## Structure
- `index.html` – Landing page
- `privacy.html` – Privacy policy
- `styles.css` – Styles
- `script.js` – Small carousel + utilities
- `assets/` – Images (replace placeholders)
- `manifest.webmanifest` – PWA metadata
