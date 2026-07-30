<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://ai.google.dev/static/site-assets/images/share-ais-513315318.png" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/e2a2ee24-adb0-4460-b6ef-bfbf286d1ab9

## Run Locally

**Prerequisites:**  Node.js

1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`

## Deploy to Vercel

This repository is configured for Vercel deployment.

1. Push the repository to GitHub.
2. Import the repo in Vercel.
3. Use the default Vite settings:
   - Build Command: `npm run build`
   - Output Directory: `dist`
4. Deploy the project.

If you prefer GitHub Pages instead, the previous workflow remains in [.github/workflows/deploy-pages.yml](.github/workflows/deploy-pages.yml).
