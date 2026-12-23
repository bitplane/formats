---
id: c64-super-hires-interlace-editor
name: "C64 Super Hires Interlace Editor"
also_known_as: []
kinds: ["raster"]
extensions: ["shi"]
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

# C64 Super Hires Interlace Editor

A small, detailed picture for the Commodore 64 made of two images shown in turn. Movable objects (sprites) add colours.

## How to recognise it

There is no signature. The extension is `.shi`. In a plain file, which has 15,355 bytes, the third byte is zero.

## Versions and variants

Plain and packed files both exist, with the same extension.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: plain and packed |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeShi`

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Extend Super Hires Interlace Editor](../c/c64-extend-super-hires-interlace-editor.md): the same for a wider picture

## Technical specification

From RECOIL's source. Each image has 96 × 200 pixels, one bit each, and two layers of sprites. Their pixels start at 3 and 2,403. In a packed file the packing starts at offset 3: a byte below 128 says how many plain bytes follow, a higher one how often the next byte is repeated.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source that could be opened; the first survey named <https://csdb.dk/release/?id=101835>, a site that refuses automated readers
- [recoil: `recoil.fu` line 11987](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L11987)
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu)
