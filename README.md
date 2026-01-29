<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/drive/1g5mRQE59cQLLu_esCeS3jp1QZ_0r8bKk

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`

## Publish to GitHub Pages

- Build and deploy: the repository includes a GitHub Actions workflow that runs on pushes to the `main` branch, builds the site with `npm run build`, and deploys the `dist/` directory to GitHub Pages.

- To build locally and preview the production build:

```
npm ci
npm run build
npx serve dist
```

Note: The workflow uses the default `GITHUB_TOKEN`. After pushing to `main`, allow a minute for the Action to complete; the site will be published to the repository's GitHub Pages URL.
