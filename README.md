# Aristok paid media training

Interactive training pages for every session of the Month 1–3 and Month 4–6 plan, published as a free static website.

Live site: `https://<your-github-username>.github.io/<repo-name>/` (after setup below)

## How it works

```
src/
  manifest.json      Session list: order, number, title, area, file name
  sessions/*.js      Content for most sessions (one block per page)
  standalone/*.html  Hand-built pages (Excel sessions 1–2, UAC lab, Retargeting lab)
  engine.css         Shared look for all generated pages
  engine.js          Lab engine (pick, calculator, sort, flow, steps, checklist, table, quiz)
  build.py           Builds everything into _site/
.github/workflows/deploy.yml   Rebuilds and publishes on every push to main
```

Every push to `main` runs `src/build.py` and publishes `_site/` to GitHub Pages. You never commit `_site/`.

## One-time setup (GitHub Pages, free)

1. Create a repository on GitHub and push this folder to the `main` branch.
2. In the repository: **Settings › Pages › Build and deployment › Source: GitHub Actions**.
3. Push any commit (or run the workflow from the **Actions** tab). The site URL appears under Settings › Pages.

GitHub Pages is free for **public** repositories. For a private repository, Pages needs a paid GitHub plan; the free alternative is Cloudflare Pages (connect the private repo, build command `python3 src/build.py`, output folder `_site`).

## Making changes

**Edit text or labs in a session**
Open the session’s block in `src/sessions/*.js`. Each page sits between `/*PAGE file-name|Page title*/` and `/*END*/`. Edit the text (HTML is allowed inside strings), commit, push. You can do this directly on github.com with the pencil icon.

**Edit a hand-built page**
Edit the file in `src/standalone/`.

**Add a session**
1. Add a block to one of the `src/sessions/*.js` files, copying an existing page as a template.
2. Add an entry to `src/manifest.json` in the right position (this sets the hub order and previous/next links).

**Change the look of every page**
Edit `src/engine.css`.

**Preview locally (optional)**
```
python3 src/build.py
python3 -m http.server -d _site 8000
```
Then open http://localhost:8000.

## Lab types (for content files)

| type | What it does | Key fields |
|---|---|---|
| `pick` | Click an option, see its detail | `items: [{label, sub, body}]` |
| `calc` | Inputs → computed output | `inputs: [{k,label,v,t}]`, `out: v => html` |
| `sort` | Drag items into the right box (click to place) | `buckets: [...]`, `items: [[text, bucketIndex, why]]` |
| `flow` | Yes/no decision tree | `start`, `nodes: {key: {q, opts:[[label,next]]} or {r, body}}` |
| `steps` | Step-by-step walkthrough | `steps: [[title, bodyHtml]]` |
| `check` | Checklist with a score ring | `items: [[label, hint, risk]]`, `verdicts` |
| `table` | Static table | `cols`, `rows` |

Each page also has `quiz: [[question, [options], correctIndex, explanation]]` and `verify: [notes]`.

## Notes

- Campaign numbers in labs are illustrative.
- Each page has a “Before the session” box listing facts to re-check, as platforms change often.
