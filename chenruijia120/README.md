# Ruijia Chen’s academic homepage

This is a single-page Vue 2 site. Run the following commands from the directory containing `package.json`.

| Command | Purpose |
| --- | --- |
| `npm ci` | Install the locked dependencies |
| `npm run serve` | Start the local development server |
| `npm run lint -- --no-fix` | Check the code without rewriting files |
| `npm run build` | Generate the static site in `dist/` |

The build leaves the GitHub Pages files in the parent directory unchanged.

## Updating the site

| Content | File |
| --- | --- |
| Biography, portrait and contact links | `src/components/sections/ProfileSection.vue` |
| Navigation and résumé link | `src/components/SiteHeader.vue` |
| News, newest first | `src/data/news.js` |
| Publications, filters and figure descriptions | `src/data/publications.js` |
| Internships and research positions | `src/data/experience.js` |
| Reviewing, volunteering and courses | `src/data/services.js` |

Add a news item with an ISO date and an array of text fragments and links. Keep spaces around inline links in the surrounding text. The homepage shows the first three entries until the reader expands the list.

For a publication, place the figure in `src/assets/publications/` and copy an existing record. Include the original pixel width and height so the page can reserve space while the figure loads. Use `full` or `posters` plus any relevant topic tags from `mr`, `a11y`, `perception` and `gaze`.

## Layout and themes

`src/App.vue` sets the section order and anchor IDs. Keep the corresponding links in `SiteHeader.vue` in sync. Each section owns its layout. Shared typography, colors and spacing live in `src/styles/base.css`.

`public/index.html` applies the initial theme before rendering. `src/components/ThemeToggle.vue` follows the system preference until a reader chooses a theme. The browser stores that choice under `theme` when local storage is available.
