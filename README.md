
# Muntaha Mashiat Abonty — Portfolio (Clean + Minimal)

Sections: About, Projects, Resume, Blog, Contact. Dark mode. No build step.

## Quick Edit
- Update About text in `index.html`.
- Edit `projects.json` to add links and more projects.
- Blog: copy `blog/welcome.html` and add entries to `blog/posts.json`.
- Contact: replace the form `action="#"` with your Formspree endpoint to receive emails.
- Résumé: your uploaded PDF is included at `assets/resume.pdf`.

## Free Hosting
- **GitHub Pages**: push the folder to a repo → Settings → Pages → Branch: `main` → root.
- **Netlify**: drag-and-drop the folder at app.netlify.com/drop.
- **Vercel**: import the repo at vercel.com/new.

Custom domain: point DNS to your chosen host; set the root to the project folder.

---

## One-command preview
```bash
./PREVIEW.sh
```
Then open http://localhost:8080

## Deploy options

### GitHub Pages
See `GITHUB_PAGES.md` for exact commands.

### Netlify (no account required to try)
1) Go to https://app.netlify.com/drop
2) Drag & drop this folder.

### Vercel
1) https://vercel.com/new
2) Import your GitHub repo and deploy.
