# Engr. Ahmed El-Shahat — Personal Website

Static bilingual (Arabic/English) personal website for Engr. Ahmed El-Shahat,
freelance training expert. Pure HTML/CSS/JS — no build step, no database.

## Structure

- `index.html` — page structure and SEO meta
- `styles.css` — design (navy #102a36, teal #0e7c7b, lime accents)
- `app.js` — bilingual content, language toggle (RTL/LTR), rendering, course list grouped by year (newest first)
- `data.js` — 156 delivered courses extracted from the CV (title, details, date, year, category, organization)
- `assets/` — portrait, book covers (`assets/books/`), organization logos (`assets/logos/`), favicon

## Publishing on GitHub Pages

Push this folder to the `a-elshahat-m.github.io` repository (branch `main`,
root folder). The site is served at https://a-elshahat-m.github.io/

## Notes

- Default language: Arabic, with an English toggle (preference saved in localStorage).
- Contact section shows email and LinkedIn only.
- Courses are a plain list grouped by year, newest first — no search or filters.
- Logos cover all 72 distinct organizations from the course list (69 logos, 3 text cards).
- A future honors/course-photos section can be added beside Books (see comment in index.html).
- Course titles are kept in English as in the CV; UI and section content are fully bilingual.
