---
id: edge-animate
name: "Adobe Edge Animate files (ANTMPL, EGLIB, AEB)"
also_known_as: ["Adobe Edge"]
kinds: ["animation", "document, catalogue or container"]
extensions: ["antmpl", "eglib", "aeb"]
mime_types: []
platforms: ["Windows", "macOS"]
developers: ["Adobe"]
first_released: ">=2011"
date_basis: "sourced limit: [Wikipedia on Adobe Edge Animate](https://en.wikipedia.org/wiki/Adobe_Edge_Animate), program announced on 1 August 2011"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "samples", "specification"]
---

# Adobe Edge Animate files (ANTMPL, EGLIB, AEB)

Templates and libraries of Edge Animate, Adobe's tool for moving web pages without Flash. A normal project is just a web page with its scripts; these files pack parts of one for use again.

## How to recognise it

| Ending | Start | Names inside, from TrID |
|---|---|---|
| `.antmpl` template | `PK 03 04` (ZIP) | `template-info.js`, `manifest.js`, `thumb.png`, `edge_includes` |
| `.eglib` library | `PK 03 04` (ZIP) | names that end in `_edge.js` and `_edgeActions.js`, `images` |
| `.aeb` binary | `AEBX` | |

TrID was made from only 4 to 8 files of each. It gives names in capitals, so the small letters are a guess.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Adobe Edge Animate (closed) | the original program; the last version is 2.0.3 of June 2014, and work on it had ended by November 2015 |

## Documentation

- [TrID, list of file types](https://mark0.net/soft-trid-deflist.html)
- [Wikipedia, Adobe Edge Animate](https://en.wikipedia.org/wiki/Adobe_Edge_Animate)

## Samples

None recorded yet.

## Original software

- [Edge Animate 6.0](https://archive.org/details/edge-animate-6-0-0-ls-17), Adobe

It was not opened for this page.

## Related formats

None known.

## Technical specification

- No description was found. The template and the library hold ordinary web files: HTML, JavaScript and PNG.

## Open questions and notes

None recorded yet.

## Sources

- [TrID, list of file types](https://mark0.net/soft-trid-deflist.html)
- [Wikipedia, Adobe Edge Animate](https://en.wikipedia.org/wiki/Adobe_Edge_Animate)
