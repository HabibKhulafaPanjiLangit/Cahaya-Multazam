# Cahaya Multazam

Static, responsive website for PT Cahaya Multazam Penuh Cinta. The site uses plain HTML, CSS, JavaScript, and an SVG logo; it has no build step or runtime dependencies.

## Live demo

https://cahaya-multazam.vercel.app/

## Vercel deployment

The project is deployed from the repository root. Use the `Other` framework preset and leave the build command empty. Vercel serves `index.html` and the adjacent static assets directly.

The `main` branch is the production branch. Once the GitHub repository is connected in Vercel, pushes to `main` update the demo automatically; pushes to other branches create preview deployments.

## Updating the site

Edit `index.html`, `styles.css`, `script.js`, or files in `assets/`. Before pushing JavaScript changes, check syntax with:

```powershell
node --check script.js
```

Then commit and push to `main`:

```powershell
git add index.html styles.css script.js assets
git commit -m "Describe the website update"
git push origin main
```
