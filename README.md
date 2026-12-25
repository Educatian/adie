# AdDIE Lab Website

Static research-group website for the Adaptive Design of Immersive E-Learning Lab at The University of Alabama.

## Site Sections

- Opening scene: the lab mark built in 3D on open water. Scrolling passes through its frames to the four games.
- Mission, research directions, people, publications, projects, courses, funding, news and honors, join and contact.

## Structure

- `index.html` holds the page text, including mission, research directions, people and game descriptions, so it is readable without JavaScript.
- `site.css` holds the layout, type and the light and dark themes.
- `app.js` renders the CV-based lists (publications, funding, talks, news, honors), the project list, search, the stills viewer, theme, navigation and the contact draft. The `LAB` table near the top lists member names as they appear in author lists. Update it when members change.
- `assets/js/courses.js` renders the courses and keeps them in step with the CV site.
- `assets/scene/` holds the 3D scene (`frames.js`), its runtime (`stage.js`) and the still images used when 3D is off. The scene loads after the page. It is skipped for reduced motion, data saver or missing WebGL2, and visitors can turn it off. Add `?tier=low` or `?tier=high` to the address to test a quality level.
- `assets/vendor/three/` is three.js r180 (MIT). `assets/fonts/` is Archivo (SIL Open Font License 1.1).
- `assets/data/cv-site-data.{json,js}` is the bundled CV snapshot, `cv-projects-data.js` the project list, `journal-covers.js` the cover lookup. `featured-projects.js` is kept as a record and is not loaded.
- `assets/games/` holds stills of unreleased games. Do not add links to builds or private repositories.
- `assets/img/og-frames.jpg` is the 1200×630 social preview.

## CV Auto-Sync

On normal hosted page loads, `sync()` in `app.js` fetches `https://educatian.github.io/cv/assets/site-data.generated.json` with `cache: "no-cache"` and refreshes publications, working papers, grants, stats, and related record-driven sections. If the fetch is unavailable, blocked, or the site is opened from `file://`, the bundled `assets/data/cv-site-data.js` snapshot remains in use.

## Local Viewing

Open `index.html` directly in a browser. A local server is optional:

```powershell
python -m http.server 8080
```

Then visit `http://localhost:8080`.

## Deployment

Deploy from the `Educatian/adie` GitHub Pages repository with the `main` branch publishing from the repository root. Keep paths relative, as the site is served at `https://educatian.github.io/adie/`.
