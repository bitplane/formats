---
id: rag-apple-ii-hi-res-fragment
name: "RAG (Apple II hi-res image fragment)"
also_known_as: []
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["rag", "bot", "top"]
mime_types: []
platforms: ["Apple II"]
developers: ["Bill Buckels"]
first_released: "<=2014"
date_basis: "sourced limit: the date of the oldest description"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "documentation"]
---

# RAG (Apple II hi-res image fragment)

A part of a picture for the hi-res mode of the Apple II, by Bill Buckels. His converter Bmp2DHR writes it when sprites are asked for in that mode.

## How to recognise it

There is no mark. The first byte is the width in bytes (1 to 40), the second the height (1 to 192), and the file is as long as the two multiplied, plus 2.

## Versions and variants

| Version | What changed | Source |
| --- | --- | --- |
| `.RAG` | A picture of any size | b2d's source |
| `.BOT` | A whole screen, 40 bytes × 192 rows | b2d's source |
| `.TOP` | The upper 160 rows, for a screen with text below | b2d's source |

## What opens it

| Program | What it does |
|---|---|
| b2d (Bmp2DHR) | writes all three |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [b2d's writer](https://github.com/digarok/b2d/blob/9ec1b36958009d4ddd939b7a41c93397b9da0df5/src/b2d.c): `saverag`, with the header and the change of the ending
- [Image fragments and masks](http://www.appleoldies.ca/bmp2dhr/sprites/): Bill Buckels, 2014: names the format and says why a fragment should be a multiple of 2 bytes wide

## Samples

None recorded yet.

## Original software

- [Bmp2DHR](http://www.appleoldies.ca/bmp2dhr/): the author's page

## Related formats

- [DHR (Double Hi-Res Raster)](../d/dhr-double-hi-res-raster.md): the same idea for the double hi-res mode
- [Apple II lo-res / hi-res screen dump](../a/apple-ii-lo-res-hi-res-screen-dump.md): the whole screen, with the rows in the order of the memory

## Technical specification

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 1 | width in bytes; each byte is 7 pixels |
| 1 | 1 | height in rows |
| 2 | width × height | the rows from top to bottom, not packed |

Each byte is as in a [hi-res screen](../a/apple-ii-lo-res-hi-res-screen-dump.md). The colours depend on whether a byte stands in an even or an odd column, so a piece should be put at an even column. The writer rounds the width up to a multiple of 7 pixels. If it was one already but the number of bytes is odd, the writer adds one more byte.

## Open questions and notes

The author's page of 2014 says that Bmp2DHR didn't write this format yet; the version kept in the b2d repository does. Of the 24 commits there, 6 are marked as written with Claude.

## Sources

- Date (a limit): [Buckels' description](http://www.appleoldies.ca/bmp2dhr/sprites/)
- [b2d's writer](https://github.com/digarok/b2d/blob/9ec1b36958009d4ddd939b7a41c93397b9da0df5/src/b2d.c)
