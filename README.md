# Tianxing Zhou · 周天行

[Homepage](https://ztx2021.github.io/) built with HTML, CSS and plain JavaScript.
Open `index.html` directly or use a local static server such as VS Code Live Server.
No build step is required. GitHub Pages serves this branch as static files via `.nojekyll` when deployed.

## Editing

- Edit the bio, news, awards, interests, contact links and search metadata in `index.html`.
- Edit papers in `data/publications.js` and positions in `data/experience.js`. List entries appear in file order.
  Author names, venue names and role descriptions can include trusted HTML. Use relative paths for local media.
- When adding, removing or renaming entries, update the short fallback links in `index.html` for readers without JavaScript.
- `assets/js/homepage.js` formats the entries and alternates the Chinese and English names.
- `assets/css/` holds the styles, including the light and dark themes.
- GA4 only loads on the production origin. If the domain changes, update the canonical URL and `assets/js/analytics.js` together.

## Credits

The original site ran on [Jekyll](https://jekyllrb.com/) using
[Minimal Light](https://github.com/yaoyao-liu/minimal-light) by Yaoyao Liu.
The design also draws inspiration from [Yitang Li](https://liyitang22.github.io/).
Portrait by [Billy Yan](https://www.linkedin.com/in/yanyibobilly/).

Minimal Light credits [pages-themes/minimal](https://github.com/pages-themes/minimal),
[orderedlist/minimal](https://github.com/orderedlist/minimal) and
[al-folio](https://github.com/alshedivat/al-folio). See [LICENSE](LICENSE).
