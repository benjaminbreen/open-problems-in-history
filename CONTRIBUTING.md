# Contributing to Open Problems in History

Contributions from historians, archivists, librarians, scientists, developers, and AI research agents are welcome.

## Ways to contribute

- **Suggest a new problem:** Use the web form at [historyproblems.com/suggest](https://historyproblems.com/suggest), `POST /api/suggest`, or open a GitHub issue.
- **Correct a citation, link, or archival shelfmark:** Open an issue or submit a pull request editing the relevant file in `data/problems/<id>.json`.
- **Add post-2016 scholarship, datasets, or field results:** Edit `data/recent/<id>.json` following [`data/recent/BRIEF.md`](data/recent/BRIEF.md), or submit a work report on the problem page.
- **Improve the site code or exhibits:** Submit a pull request against `src/`, `api/`, or `scripts/`.

## Editing problem data

1. Read [`data/SCHEMA.md`](data/SCHEMA.md) before modifying or adding a file in `data/problems/`.
2. Verify every citation (author, title, year, venue, and DOI or stable URL) and every archival URL before submitting.
3. Run the build and test suite locally:

   ```bash
   npm run build
   npm test
   ```

4. If your change alters the number of problems, top-level structure, or API endpoints, update [`README.md`](README.md) as noted in [`docs/MAINTENANCE.md`](docs/MAINTENANCE.md).

## Linking sources in articles

Link the first substantive mention of one or two people central to the story. A reliable biography or Wikipedia entry gives readers a way to identify them. When a passage turns on a letter, book, painting, or recording, link its title or description to the relevant page, object, or track in the holding collection. If the article refers to both the original and a later reprint, label each link with its date. Keep repeated mentions plain and retain the full citation in the notes.

## Maps in articles

Use the Psalmanazar exhibit as a working example. Its [page template](src/exhibits/leads/psalmanazar.js) calls `atlasFigure` with a region, places, a legend, and source credits. Its [browser module](src/exhibits/leads/static/psalmanazar/exhibit.js) passes the figure and places to `createAtlas`, then calls `setScene` to choose a focal place, related places, routes, and distance rings. Load `/shared/maps/atlas.css` on the page. The viewer places labels, handles zoom and town selection, and keeps credits behind the information button. Give each place a stable ID, name, longitude, latitude, and a short description.

For new geography, copy the [southern France region file](assets/shared/maps/southern-france.json). Set `bounds` to the full image area and `extent` to the opening view, both in west, south, east, north order. Leave a margin around the opening view for different screen shapes. Give the region its own image filename, then run the following command with Python, NumPy, SciPy, and Pillow installed.

```sh
python3 scripts/map-relief.py assets/shared/maps/your-region.json --cache /tmp/history-map-data
```

Add an `overview` with its own name, extent, image and bounds when readers need a wider view. Run the same command with `--overview` to generate that sheet. Minus and the locator open it, and Reset returns to the article view. The music and Makassar exhibits use the viewer’s `onActivate` callback to connect map selection to their own audio and archival records.

The command downloads the elevation and Natural Earth data and writes a local WebP. Check in that image with the region file and credit the terrain sources for the area. The site build and reader’s browser use the checked-in plate. Routes and place labels stay editable independently of the relief.

## Licensing

By contributing code to this repository, you agree to license your code contributions under the [MIT License](LICENSE) and your dataset/prose contributions under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
