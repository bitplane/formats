---
id: balsamiq-mockups
name: "Balsamiq Mockups (BMML, BMPR)"
also_known_as: ["Balsamiq Wireframes", "Balsamiq Mockups Markup Language"]
kinds: ["vector", "document, catalogue or container"]
extensions: ["bmml", "bmpr"]
mime_types: []
platforms: ["Windows", "macOS", "Web"]
developers: ["Balsamiq"]
first_released: "2008"
date_basis: "sourced: [Balsamiq on Wikipedia](https://en.wikipedia.org/wiki/Balsamiq), first release of the program, June 2008"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "specification"]
---

# Balsamiq Mockups (BMML, BMPR)

Drawings of screens for programs and websites, made to look like pencil sketches. The older files hold one sketch each. The newer ones hold a whole project.

## How to recognise it

| Ending | Start of the file |
|---|---|
| `.bmml` | XML text with `<mockup version="1.0" skin="` |
| `.bmpr` | an SQLite database, `SQLite format 3` |

## Versions and variants

`.bmpr` came with Balsamiq Mockups 3. That program can take in a folder or ZIP file of `.bmml` sketches and can export a project as such a ZIP file. The present program does not open `.bmml`.

## What opens it

| Program | What it does |
|---|---|
| Balsamiq Wireframes (closed) | `.bmpr` |
| Balsamiq Mockups 3 (closed) | `.bmpr`, and `.bmml` by import |
| json-converter-bmpr | open source; turns `.bmpr` into JSON |

## Documentation

- [Manual of Balsamiq Mockups 3](https://balsamiq.com/assets/product/mockups3fordesktop/balsamiq-mockups-3-for-desktop-documentation.pdf): describes the tables of a `.bmpr` file
- [Moving to the present program](https://balsamiq.com/support/docs/getting-started/desktop/transitioning/), Balsamiq
- [json-converter-bmpr](https://github.com/waqasilyas/json-converter-bmpr/tree/6f440a0f20833417e27e205dddd735b242022b8e)
- [Balsamiq](https://en.wikipedia.org/wiki/Balsamiq) on Wikipedia
- [TrID, list of file types](https://mark0.net/soft-trid-deflist-b.html)

## Samples

None recorded yet.

## Original software

- [Balsamiq Mockups 3.5.16](https://archive.org/details/BalsamiqMockups3Installer), for Windows

It was not opened for this page.

## Related formats

None known.

## Technical specification

The manual names four tables in a `.bmpr` database: INFO, RESOURCES, BRANCHES and THUMBNAILS. A resource is a sketch, a picture or another part of the project. A branch is another version of a sketch.

## Open questions and notes

None recorded yet.

## Sources

- [Manual of Balsamiq Mockups 3](https://balsamiq.com/assets/product/mockups3fordesktop/balsamiq-mockups-3-for-desktop-documentation.pdf)
- [Moving to the present program](https://balsamiq.com/support/docs/getting-started/desktop/transitioning/)
- [json-converter-bmpr](https://github.com/waqasilyas/json-converter-bmpr/tree/6f440a0f20833417e27e205dddd735b242022b8e)
- [Balsamiq](https://en.wikipedia.org/wiki/Balsamiq)
- [TrID, list of file types](https://mark0.net/soft-trid-deflist-b.html)
