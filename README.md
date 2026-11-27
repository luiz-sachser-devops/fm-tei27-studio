# Food Memories — TEI '27 Studio Workshop

Website for the **Food Memories: Exploring Intangible Cultural Heritage Through Embodied Storytelling** studio workshop at [TEI '27](https://tei.acm.org/2027/) (January 24–27, 2027, Lisbon, Portugal).

## Structure

- `index.html` — Single-page static site with workshop overview, modules, schedule, learning goals, organisers, and call for participation
- `css/style.css` — RELISH editorial design system (warm cream, terracotta, olive, gold)
- `js/main.js` — Three.js interactive particle/organic-form canvas, scroll reveal, sensory prompt card explorer, and citation copy
- `src/` — Studio proposal PDF and RELISH visual assets

## Local Preview

```bash
python3 -m http.server 8787
```

Then open `http://localhost:8787`.

## Deploying to GitHub Pages

1. Initialize git and push to a GitHub repository:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Food Memories TEI '27 studio website"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git push -u origin main
   ```
2. On GitHub, go to **Settings → Pages**.
3. Under **Build and deployment**, select **Deploy from a branch**, choose `main` and `/ (root)`, and click **Save**.
4. Your site will be live at `https://<your-username>.github.io/<your-repo>/`.
