<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
# Minimal static site for GitHub Pages

This repository now includes a minimal static site in the `docs/` folder that can be served by GitHub Pages.

Quick setup:

- In your repository settings on GitHub, go to **Pages**.
- Set **Source** to: **Main branch** / **docs folder** and save.

The site will be available at `https://<your-username>.github.io/<repository>/` after a short deploy delay.

If you want a React or built site instead, build your app locally and copy the build output into `docs/`, then commit and push.

Example commands to publish a built site to `docs/` (adjust to your build tool):

```bash
# build (example for Vite)
npm run build
# copy output to docs/
rm -rf docs && mkdir docs && cp -r dist/* docs/
git add docs && git commit -m "Publish site" && git push origin main
```

That's it — Pages will serve the plain HTML in `docs/` with no additional CI required.
git add docs && git commit -m "Publish site" && git push origin main
