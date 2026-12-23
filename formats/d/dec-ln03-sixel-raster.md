---
id: dec-ln03-sixel-raster
name: "DEC LN03 sixel raster"
also_known_as: []
kinds: ["raster"]
extensions: ["ln03"]
mime_types: []
platforms: []
developers: []
first_released: "~1986"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: draft
needs: ["date", "versions", "specification", "samples"]
---

# DEC LN03 sixel raster

No description yet.

## How to recognise it

Not recorded yet.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| ImageMagick | reads |
| netpbm pbmtoln03 | writes only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Description: <https://netpbm.sourceforge.net/doc/directory.html>

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

- the printer codes before the picture hide it from ImageMagick's signature test, so it needs the prefix SIXEL:. ImageMagick writes plain sixel, without those codes

## Sources

- Date: no source
- [netpbm program list](https://netpbm.sourceforge.net/doc/directory.html)
- [im: `coders/sixel.c`](https://github.com/ImageMagick/ImageMagick/blob/66f4398441a0cdc08324962a98b0c472f7df0cee/coders/sixel.c)
