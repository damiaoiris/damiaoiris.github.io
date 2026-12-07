# damiaoiris.github.io

Personal / academic website for Íris Damião, built with [al-folio](https://github.com/alshedivat/al-folio).

## Local preview

```bash
docker compose up
```

Then open http://localhost:8080.

## Updating content

- **Bio / homepage**: `_pages/about.md`
- **CV**: `_data/cv.yml` (rendered at `/cv/`); the downloadable PDF is `assets/pdf/cv.pdf`
- **Publications**: `_bibliography/papers.bib`
- **Projects**: `_projects/`
- **News**: `_news/`

Pushing to `main` triggers `.github/workflows/deploy.yml`, which builds the site and deploys it to the `gh-pages` branch.
