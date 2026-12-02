# amanjohar.github.io

Personal resume site for **Amandeep Singh Johar** — OSCP-certified penetration tester and red team operator. Published at [amanjohar.github.io](https://amanjohar.github.io/) via GitHub Pages.

## What's here

| Path | Purpose |
|---|---|
| `index.html` | The live resume page — self-contained HTML/CSS, greyscale terminal-style theme, no build step |
| `images/profile-grey.jpg` | Greyscale profile portrait used on the page |
| `404.html` | Terminal-flavoured "Intruder Alert" 404 page |
| `images/` | Favicon and misc assets |
| `.github/workflows/static.yml` | GitHub Pages deploy workflow — uploads the repo root on every push to `master` |

## Editing the resume

All content lives directly in `index.html`. Each experience entry is an `<article class="job">` block; skills are chips in the left sidebar. No framework, no dependencies — edit the HTML, commit, and the Pages workflow deploys in about a minute.

To preview locally, just open `index.html` in a browser, or serve the folder:

```bash
python -m http.server 8000
# then visit http://localhost:8000
```

For a PDF, use the **Print / Save PDF** button on the page — a print stylesheet renders a clean light version on A4.

## Deployment

Pushes to `master` trigger `.github/workflows/static.yml`, which deploys the repository root to GitHub Pages automatically.

## License

See [LICENSE](LICENSE).
