---
id: rgf-lego-mindstorms-ev3
name: "RGF (LEGO Mindstorms EV3)"
also_known_as: []
kinds: ["raster"]
extensions: ["rgf"]
mime_types: []
platforms: []
developers: ["LEGO"]
first_released: "2013"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["versions", "documentation", "samples"]
---

# RGF (LEGO Mindstorms EV3)

Black and white pictures for the small screen of the LEGO Mindstorms EV3, a computer for building robots from 2013.

## How to recognise it

There is no signature. The extension is `.rgf`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| ImageMagick | reads and writes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found from LEGO.

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

From ImageMagick's source. The first byte is the width and the second the height. The pixels follow, one bit each, with the leftmost in the lowest bit. Every row begins on a new byte, and a 1 is black.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Lego_Mindstorms_EV3>
- [ImageMagick: `coders/rgf.c`](https://github.com/ImageMagick/ImageMagick/blob/66f4398441a0cdc08324962a98b0c472f7df0cee/coders/rgf.c)
