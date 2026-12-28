---
id: creately-diagram-cdml
name: "Creately diagram (CDML)"
also_known_as: ["Creately Document Markup Language"]
kinds: ["vector"]
extensions: ["cdml"]
mime_types: []
platforms: ["Web"]
developers: ["Cinergix"]
first_released: ">=2008"
date_basis: "sourced limit: [Wikipedia on Creately](https://en.wikipedia.org/wiki/Creately), which gives October 2008 as the start of Creately"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "specification"]
---

# Creately diagram (CDML)

A backup file for diagrams from Creately, a web page for drawing diagrams. It keeps the embedded pictures and the links.

## How to recognise it

By the ending `.cdml`. The file is XML; the one under Samples starts with the element `<creately-doc`, which has the attribute `format-version="1.0"`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Creately (web page, closed) | the original program; exports and imports the file, for users of paid plans |

## Documentation

- [Backup diagrams locally](https://creately.com/blog/announcements/backup-diagrams-locally-and-bulk-pricing/): the maker introduces the format

## Samples

- [`01 - FRONTEND DEVELOPMENT WORKFLOW.cdml`](https://github.com/senthilsweb/Presales/raw/321e69d4c26c7931c2cac671e0cbc88684a9159a/Architectural%20Diagrams/01%20-%20FRONTEND%20DEVELOPMENT%20WORKFLOW.cdml) (239,910 bytes)

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

The maker has not described the layout. The file under Samples is XML with the outer element `creately-doc`. The name of the diagram is in `docname`, the lines between the shapes are `connector` elements inside `connectors`, and each has a kind and a place in the order of drawing (`zorder`).

## Open questions and notes

- The maker's page carries the date 28 November 2024, but that is the date of a later change.

## Sources

- [Backup diagrams locally](https://creately.com/blog/announcements/backup-diagrams-locally-and-bulk-pricing/)
- The file under Samples: the start and the elements
