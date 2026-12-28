---
id: c64-interlace-super-hires-painter
name: "C64 Interlace-Super-Hires Painter"
also_known_as: []
kinds: ["raster"]
extensions: ["ish"]
mime_types: []
platforms: ["Commodore 64"]
developers: []
first_released: "~1994"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "original software"]
---

# C64 Interlace-Super-Hires Painter

A picture for the Commodore 64 made of two images shown in turn, with movable objects (sprites) on top for more colours.

## How to recognise it

There is no signature. The file has exactly 30,738 bytes. The extension is `.ish`. Image System uses the same extension for files of 9,194 bytes.

## Versions and variants

One version is known.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: same extension as Image System; both sizes are handled |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeIsh`

## Samples

None recorded yet.

## Original software

Not found. The titles on archive.org, the names in TOSEC's collection for the Commodore 64 and the directory of [zimmers.net](https://www.zimmers.net/anonftp/pub/cbm/c64/graphics/editors/) gave nothing for the name. csdb.dk refuses automated readers.

## Related formats

- [Image System](../i/image-system.md): a different format with the same extension

## Technical specification

From RECOIL's source. The two images start at 2 and 15,370 and have 320 × 200 pixels each. The mixing of picture and sprites is in the source, but was not described here.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [recoil: `recoil.fu` line 12082](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L12082)
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu)
