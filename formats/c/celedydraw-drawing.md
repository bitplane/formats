---
id: celedydraw-drawing
name: "CeledyDraw drawing"
also_known_as: []
kinds: ["vector", "document, catalogue or container"]
extensions: ["cdw"]
mime_types: []
platforms: ["Windows"]
developers: ["Celedy Software"]
first_released: "<=2005"
date_basis: "sourced limit: CeledyDraw 2, listed on 1 June 2005"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "samples", "original software", "reverse engineering"]
---

# CeledyDraw drawing

Drawings of CeledyDraw, a shareware program by Celedy Software for graphic design and desktop publishing at home, at school and in small firms. It has freehand and Bézier tools, artistic text, templates and a gallery of more than 7000 vector symbols.

## How to recognise it

By TrID's list, made from 54 files, it is a compound file, the container of older Microsoft Office files, so it starts with `D0 CF 11 E0 A1 B1 1A E1`. It has a stream called `Contents`, and the texts `CPage` and `CDraw` occur in it.

Other programs also use the ending `.cdw`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| CeledyDraw 2 (Windows, closed) | the program itself; it exports PDF, AI and EPS |

## Documentation

No description was found.

- [TrID's definition](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/c/cdw.trid.xml), from 54 files
- [CeledyDraw 2 at File Oasis](http://www.fileoasis.com/48966/details-celedydraw-2.html): what the program does

## Samples

None recorded yet.

## Original software

No copy was found. File Oasis only has the description and a link to the maker's site.

## Related formats

- [CorelDRAW](../c/coreldraw.md): a drawing program of the same sort

## Technical specification

The layout isn't known. `CPage` and `CDraw` look like names of classes in the program, for a page and a drawn thing. A program for compound files shows the streams.

## Open questions and notes

None recorded yet.

## Sources

- Date: [CeledyDraw 2 at File Oasis](http://www.fileoasis.com/48966/details-celedydraw-2.html), which gives 1 June 2005 as the day of the last change
- [TrID's definition](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/c/cdw.trid.xml)
