# GitHub Pages quick publish

```bash
# 1) Create a new GitHub repo (empty), then run:
git init
git add .
git commit -m "Initial commit: portfolio"
git branch -M main
git remote add origin https://github.com/<your-username>/<repo-name>.git
git push -u origin main

# 2) In GitHub: Settings → Pages → Source = 'Deploy from a branch'
#    Branch = main, Folder = /(root). Save. Your site will be live shortly.
```
