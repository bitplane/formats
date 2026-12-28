---
id: dynamic-auto-painter-template
name: "Dynamic Auto-Painter template (AOP, AOA)"
also_known_as: ["HDAOP", "DAPainter"]
kinds: ["document, catalogue or container"]
extensions: ["aop", "hdaop", "aoa", "pn1", "pn2", "pn3", "tmb"]
mime_types: []
platforms: ["Windows", "macOS"]
developers: ["Mediachance"]
first_released: "<=2022"
date_basis: "sourced limit: the manual of version 7 has the year 2022"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "samples", "specification", "reverse engineering"]
---

# Dynamic Auto-Painter template (AOP, AOA)

Templates of Dynamic Auto-Painter, a program that turns a photo into a painting. A template tells it which brushes and strokes to use. The `.aop` file is the main one of several; two pictures with 100 brush strokes each lie next to it.

## How to recognise it

Only the endings are known.

## Versions and variants

| Ending | What it is |
|---|---|
| `.aop` | the main file of a template. Its two maps are JPEG pictures of 3000 by 3000 pixels |
| `.hdaop` | the same with maps of up to 6000 by 6000 pixels |
| `.aoa` | a complete alternative template; no longer advised by the maker |
| `.pn1`, `.pn2`, `.pn3`, `.tmb` | named only in Konvertor's list |

## What opens it

| Program | What it does |
|---|---|
| Dynamic Auto-Painter (Windows, macOS) | the program itself |
| Konvertor (Windows, closed) | reads all but `.hdaop`, by its own list, as "DAPainter" |

None of the programs was run for this page.

## Documentation

- [Manual of version 7](https://www.mediachance.com/dap/DAP7-manual.pdf) (PDF), by the maker: how to make a template
- [Manual of version 6](https://www.mediachance.com/files/DAP6-manual.pdf) (PDF), by the maker

## Samples

None recorded yet.

## Original software

- [Dynamic Auto-Painter](https://www.mediachance.com/dap/index.html), the maker's page
- [Questions and answers](https://www.mediachance.com/dap/faq.html), the maker's page with older versions to download

## Related formats

None known.

## Technical specification

The manuals say what belongs to a template, but not how the `.aop` file is built.

## Open questions and notes

- The program is older than the date above: the maker's page starts its history with version 1 in 2008. Whether that version had templates of this kind is not known.

## Sources

- The date: [manual of version 7](https://www.mediachance.com/dap/DAP7-manual.pdf)
- [Konvertor's list](https://www.logipole.com/formats-g-en.htm)
- [Manual of version 6](https://www.mediachance.com/files/DAP6-manual.pdf)
