# Student Laptop Finder

A student laptop catalogue built for SW302 Assignment 2 using JavaScript ES modules and Tailwind CSS 4.

## Requirements
- Node.js (LTS)
- VS Code
- VS Code Live Server extension (or another local static server)

## Install and build
1. Open this folder in VS Code.
2. Open the terminal in the project folder.
3. Run `npm install`.
4. Run `npm run build` to generate `dist/output.css`.
5. Start Live Server from `index.html` (or run `npm run dev` in one terminal and use a local server in another).

For development, keep `npm run dev` running so Tailwind rebuilds the CSS when classes change.

## Pages
- `index.html`: overview and live statistics
- `laptops.html`: search, category, price and RAM filters, sorting
- `details.html?id=1`: one laptop's details
- `favorites.html`: saved laptops and price summary
- `compare.html`: compare 2–4 saved laptops

## Data and storage
Laptop records are stored in `data/laptops.json` and loaded using `fetch()`.
Favorites and the selected theme are stored in `localStorage`.

## Notes
- Do not open the HTML files directly with `file://`; use Live Server because the app loads JSON with `fetch()`.
- Product photos are illustrative remote image URLs and require an internet connection.
- Replace `your-github-repository-link` below with the GitHub repository you create for your own project.
- `node_modules` is intentionally not included in the submission.

## GitHub repository
your-github-repository-link
