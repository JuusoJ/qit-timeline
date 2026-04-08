# Quantum Information Technology Timeline

Static GitHub Pages project for a horizontal, scrollable scientific timeline.

## Files

- `index.html` – page structure
- `styles.css` – visual design and layout
- `script.js` – CSV loading and timeline rendering
- `data/timeline.csv` – cleaned timeline dataset

## Run locally

Because the page loads CSV with `fetch()`, use a local server instead of opening `index.html` directly.

Example with Python:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Deploy to GitHub Pages

1. Create a GitHub repository.
2. Upload all files from this folder.
3. In repository settings, enable **GitHub Pages**.
4. Set the source branch, usually `main` / root.

## Next recommended steps

1. Refine CSV content and wording.
2. Add era labels directly on the line.
3. Improve mobile behavior.
4. Add filters or category toggles.
5. Add citations/sources for each event.
