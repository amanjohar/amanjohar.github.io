# amanjohar.github.io

Personal resume site for **Amandeep Singh Johar** — OSCP-certified penetration tester and red team operator. Published at [amanjohar.github.io](https://amanjohar.github.io/) via GitHub Pages.

## What's here

| Path | Purpose |
|---|---|
| `index.html` | The live resume page — self-contained HTML/CSS, greyscale terminal-style theme, no build step |
| `portfolio.html` | Portfolio landing page — conveyor services carousel, experience timeline, services proficiency. Links to `resume.html` and back here |
| `resume.html` | Standalone CV-02 resume with a floating Home button and a dedicated A4 print stylesheet |
| `assets/portfolio.css`, `assets/portfolio.js` | Namespaced styles and carousel script for the portfolio page only |
| `resume-print-preview.pdf` | Sample export of `resume.html` printed to A4, kept as a regression reference |
| `images/profile-grey.jpg` | Greyscale profile portrait used on the pages |
| `404.html` | Terminal-flavoured "Intruder Alert" 404 page |
| `images/` | Favicon and misc assets |
| `.github/workflows/static.yml` | GitHub Pages deploy workflow — uploads the repo root on every push to `master` |

## Editing the resume

All content lives directly in `index.html` and `resume.html`. Resume experience entries use the `<article class="job">` / `.tlx-item` blocks; the portfolio timeline mirrors it. The portfolio carousel content is the `.service-card` blocks in `portfolio.html`. No framework, no dependencies — edit the HTML, commit, and the Pages workflow deploys in about a minute.

To preview locally, just open the pages in a browser, or serve the folder:

```bash
python -m http.server 8000
# then visit http://localhost:8000
```

For a PDF, use the **Print / Save PDF** button on either page — a print stylesheet renders a clean light version on A4. Keep panels unbroken when editing: the print CSS relies on `break-inside: avoid` and a flattened single-column flow, since Chrome cannot fragment CSS grid across pages.

## Deployment

Pushes to `master` trigger `.github/workflows/static.yml`, which deploys the repository root to GitHub Pages automatically.

## License

See [LICENSE](LICENSE).
