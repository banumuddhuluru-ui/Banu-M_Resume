# Banu M — Digital Portfolio

A responsive React + Vite portfolio with a midnight-black, lavender-purple and white theme.

## Requirements
- Node.js 20 or newer (LTS recommended)
- npm (included with Node.js)

## Run on your computer
1. Extract this ZIP file.
2. Open the **Banu-Digital-Portfolio** folder in VS Code (the folder containing `package.json`).
3. Open **Terminal → New Terminal**.
4. Run these commands one at a time:

   ```bash
   npm install
   npm run dev
   ```
5. Open the local address printed in the terminal (normally `http://localhost:5173`).

## Deploy to Vercel (recommended)
1. Upload the project to a GitHub repository. Make sure `package.json`, `index.html`, `src/`, and `public/` are in the repository's root folder.
2. Sign in at https://vercel.com and choose **Add New → Project**.
3. Import the GitHub repository.
4. Vercel should detect **Vite** automatically. Confirm these settings:
   - Framework Preset: **Vite**
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Install Command: `npm install`
5. Select **Deploy**. The included `vercel.json` already specifies these build settings.

## Deploy to Netlify
1. Sign in at https://app.netlify.com and choose **Add new site → Import an existing project**.
2. Connect the GitHub repository.
3. Build command: `npm run build`
4. Publish directory: `dist`
5. Deploy. The included `netlify.toml` contains these settings.

## Important project files
- `src/App.jsx` — portfolio content, projects, skills and contact details.
- `src/styles.css` — design and responsive styling.
- `public/assets/banu-profile.webp` — profile photo. Keep this file in this exact location so the photo loads.
- `index.html` — page title and metadata.

## Before publishing
Check the email, phone number, LinkedIn/GitHub links, project links, education and certification details in `src/App.jsx`. Update anything that has changed.

## Production build test
Run:

```bash
npm install
npm run build
npm run preview
```

The production files are generated in `dist/`.
