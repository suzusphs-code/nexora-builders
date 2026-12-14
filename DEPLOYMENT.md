# Deployment guide — Fieldwork Studio

This site is a static React + Vite build. It deploys to **GitHub Pages only**: no server, no database, no paid hosting.

Live URL once deployed: `https://<your-github-username>.github.io/agency-portfolio/`

## 1. Create the repository

1. On GitHub, create a new **public** repository named `agency-portfolio` (private repos need a paid plan for Pages).
2. In this folder, run:
   ```bash
   git init -b main
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/<your-github-username>/agency-portfolio.git
   git push -u origin main
   ```

## 2. Turn on GitHub Pages

1. Repository **Settings → Pages**.
2. Under **Build and deployment → Source**, choose **GitHub Actions**.
3. Open the **Actions** tab. The *Deploy to GitHub Pages* workflow runs on every push to `main`. When it finishes, the site is live at the URL above.

The workflow (`.github/workflows/deploy.yml`) runs `npm ci` and `npm run build`, then publishes `dist/`.

## 3. Connect the contact form

The form is **disabled and shows a "Form not connected yet" notice** until a real endpoint is configured. It never pretends to send.

### Option A: Formspree
1. Sign up at formspree.io and create a form. Copy the endpoint, e.g. `https://formspree.io/f/abcdwxyz`.
2. In the repo: **Settings → Secrets and variables → Actions → Variables → New repository variable**:
   - `VITE_FORM_PROVIDER` = `formspree`
   - `VITE_FORM_ENDPOINT` = your endpoint URL
3. Re-run the workflow (Actions → Deploy to GitHub Pages → Run workflow).

### Option B: Web3Forms
1. Get a free access key at web3forms.com (sent to the inbox you choose).
2. Add repository variables:
   - `VITE_FORM_PROVIDER` = `web3forms`
   - `VITE_WEB3FORMS_KEY` = your access key
3. Re-run the workflow.

Both values are public by design (they end up in the built JavaScript). Restrict the allowed domain in the provider's dashboard to `<your-github-username>.github.io` to limit abuse.

### Test it
1. Open the live site and submit the form with real-looking details.
2. Confirm the message arrives in your inbox (check spam).
3. Also test the error path: temporarily go offline and submit. You should see a "Message not sent" error.

Until you have done this test, treat the form as **untested**.

## 4. Customise the content

All text, prices and pages live in `src/site.js`. Colours and fonts are in `src/styles/theme.css`. Replace the sample content and the fictional contact details before launch.

## Local development

```bash
npm install
cp .env.example .env     # then fill in your form settings
npm run dev              # http://localhost:5173
npm run build            # production build into dist/
npm run preview          # serve dist/ locally
npm run smoke            # render every route as a quick check
```

## How GitHub Pages compatibility is handled

- **Routing:** `HashRouter`, so URLs look like `/#/menu`. Deep links and refreshes work on static hosting with no rewrite rules.
- **Base path:** `vite.config.js` reads `VITE_BASE_PATH`. The workflow sets it to `/agency-portfolio/`; the default `./` also works from any folder.
- **Assets:** fonts are bundled through npm (no Google Fonts request), artwork is inline SVG, and the favicon is in `public/`. There are no absolute `/...` asset URLs in source.
- **No runtime server:** `dist/` is plain HTML, CSS and JS.

## Custom domain (optional)
Settings → Pages → Custom domain. If you use one at the domain root, set `VITE_BASE_PATH` to `/` in the workflow.

## Troubleshooting
| Symptom | Fix |
|---|---|
| Blank page, 404s for `/assets/...` | The build ran without the repo base path. Use the provided workflow, or build with `VITE_BASE_PATH=/agency-portfolio/`. |
| Workflow fails at "deploy" | Settings → Pages → Source must be **GitHub Actions**. |
| Form says "not connected" | Variables not set, or set after the last build. Re-run the workflow. |
| `npm ci` fails | Commit `package-lock.json`. |
