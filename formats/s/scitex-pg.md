---
id: scitex-pg
name: "Scitex PG (Page)"
also_known_as: ["Scitex HandShake PG"]
kinds: ["document, catalogue or container"]
extensions: []
mime_types: []
platforms: ["Scitex workstations"]
developers: ["Scitex"]
first_released: "1986"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: researched
needs: ["samples", "original software"]
---

# Scitex PG (Page)

A page from Scitex systems for preparing pages for print. It says where shapes and pictures go. It is one of the five Scitex HandShake formats.

## How to recognise it

The letters `PG` at offset 80.

## Versions and variants

No versions were found.

## What opens it

No open reader was found.

## Documentation

- [Graphics File Formats: Scitex HandShake](https://web.archive.org/web/20140711150035/http://oreilly.com/www/centers/gff/formats/scitex/) (archived copy)

## Samples

None found yet.

## Original software

The Scitex systems themselves: computers sold together with their programs. No copy of the programs was found.

## Related formats

- [Scitex CT](../s/scitex-ct.md): full-colour pictures
- [Scitex LW](../s/scitex-lw.md) and [Scitex BM](../s/scitex-bm.md)

## Technical specification

From "Graphics File Formats", in an archived copy on O'Reilly's site. Numbers are written as text: a sign and digits.

Two headers, each filling 1024 bytes, come first. The first has the file name (80 bytes) and the two-letter kind at offset 80. The second has:

| Offset | Size | What it is |
|---|---|---|
| 0 | 1 | 0 = millimetres, 1 = inches |
| 1 | 1 | number of inks |
| 2 | 2 | which inks: bit 0 cyan, 1 magenta, 2 yellow, 3 black |
| 4 | 14 | height in those units |
| 18 | 14 | width |
| 32 | 12 | height in pixels |
| 44 | 12 | width in pixels |
| 56 | 6 | number of entries |
| 62 | 16 | background colour |
| 78 | 1 | 0 = single page, 1 = double page |
| 80 | 14 | width of the left page |

Then come the entries, in blocks of 256 bytes. They are drawn in order, so later ones lie on top. Places are measured from the top left corner. Each entry begins with its type (3 for a shape), the kind of shape and the number of blocks:

| Kind | Shape |
|---|---|
| 2 | rectangle, with a style for each corner |
| 3 | ellipse |
| 5 | polygon |
| 6 | line through two or more points |

Other entries place a CT or LW picture. Rectangles, ellipses and pictures can be turned. Closed shapes can have up to 10 frames, and can be hollow.

## Open questions and notes

None recorded yet.

## Sources

- Date, the year HandShake came into use: <https://web.archive.org/web/20140711150035/http://oreilly.com/www/centers/gff/formats/scitex/>
- <https://web.archive.org/web/20140711150035/http://oreilly.com/www/centers/gff/formats/scitex/>
