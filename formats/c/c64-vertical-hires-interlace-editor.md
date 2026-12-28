---
id: c64-vertical-hires-interlace-editor
name: "C64 Vertical Hires Interlace Editor"
also_known_as: []
kinds: ["raster"]
extensions: ["vhi"]
mime_types: []
platforms: ["Commodore 64"]
developers: []
first_released: "~1997"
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

# C64 Vertical Hires Interlace Editor

A picture for the Commodore 64 made of two fine images shown in turn, so that their colours mix.

## How to recognise it

There is no signature. The extension is `.vhi`. A plain file has 17,389 bytes.

## Versions and variants

Plain and packed files both exist, with the same extension.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: plain or packed, two blended frames |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeVhi`

## Samples

None recorded yet.

## Original software

Not found. The titles on archive.org, the names in TOSEC's collection for the Commodore 64 and the directory of [zimmers.net](https://www.zimmers.net/anonftp/pub/cbm/c64/graphics/editors/) gave nothing for the name. csdb.dk refuses automated readers.

## Related formats

- [Hireslace Editor](../c/c64-hireslace-editor.md): the same idea with a table for each image

## Technical specification

From RECOIL's source. Each image has 320 × 200 pixels, one bit each. They start at 2 and 8,194, and share one table with two colours per square at 16,386. In a packed file a byte of 0 or 1 says whether plain or repeated bytes follow, and the next byte is their number, where 0 means 256.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [recoil: `recoil.fu` line 11043](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L11043)
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu)
