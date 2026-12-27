# AdDIE Lab Website

Static research-group website for the Adaptive Design of Immersive E-Learning Lab at The University of Alabama.

## Site Sections

- Opening: the lab mark built in 3D on open water, with the lab name, affiliation and director.
- Mission, research directions (one arch with a 3D emblem each), partners (globe), research programs, people, publications, projects (including the learning games), courses, funding, news and honors, join and contact.

## Structure

- `index.html` holds the page text, including mission, research directions, people and game descriptions, so it is readable without JavaScript.
- The research programs section in `index.html` is written by hand from the public record: five programs, each with folded themes. When a paper changes status (for example from under review to published), update its theme there as well; it is not filled from the CV data.
- The news stories (`<ol class="stories">` in the news section of `index.html`) are written by hand. Do not put them in `assets/data/cv-site-data.{json,js}`: that data is generated from the CV, and the next update would overwrite them. The one-line News and Honors lists below the stories still come from the CV data. To add a story, copy an `<li><article id="news-...">` block to the top of the list, newest first, and use only facts that are public or cleared for publication. Each story covers one piece of news and is dated by the day the lab received it (or, without a notice, by the publication date). The six newest stories are shown; move older ones into the "Earlier stories" fold and update its count.
- `site.css` holds the layout, type and the light and dark themes.
- `app.js` renders the CV-based lists (publications, funding, talks, news, honors), the project list, search, the stills viewer, theme, navigation and the contact draft. The `LAB` table near the top lists member names as they appear in author lists. Update it when members change.
- `assets/js/courses.js` renders the courses and keeps them in step with the CV site.
- `assets/scene/` holds the 3D scene behind the page (`lab.js`), its runtime (`stage.js`), the section and card movement (`depth.js`) and the still images used when 3D is off. Each section marked `data-view` in `index.html` names a state of the scene. The scene loads after the page. It is skipped for reduced motion, data saver or missing WebGL2, and visitors can turn it off. Add `?tier=low` or `?tier=high` to the address to test a quality level.
- `assets/vendor/three/` is three.js r180 (MIT). `assets/fonts/` is Archivo (SIL Open Font License 1.1).
- `assets/data/cv-site-data.{json,js}` is the bundled CV snapshot, `cv-projects-data.js` the project list, `journal-covers.js` the cover lookup. `featured-projects.js` is kept as a record and is not loaded.
- `assets/data/partners.js` holds the partner positions for the globe, in the order of the list in `index.html`. The land outline comes from Natural Earth (public domain).
- `assets/games/` holds stills of the learning games. Reboot Seoul 2050 and Ethobot VR link to their public builds. MECHA LAB and Trace to Tide are not released, so do not link to their builds or to private repositories.
- `assets/img/og-water.jpg` is the 1200×630 social preview.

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
