---
id: c64-super-hires-editor
name: "C64 Super Hires Editor"
also_known_as: []
kinds: ["raster"]
extensions: ["she"]
mime_types: []
platforms: ["Commodore 64"]
developers: []
first_released: "~1995"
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

# C64 Super Hires Editor

A small, detailed picture for the Commodore 64. Movable objects (sprites) lie on top of the picture and add colours.

## How to recognise it

There is no signature. The extension is `.she`. The size tells the version.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| 1 | not found | 3,250 bytes; 96 × 88 pixels, two layers of sprites | [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu) |
| 2 | not found | 8,642 bytes; 192 × 168 pixels, one layer | as above |

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: versions 1 and 2, each by size |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeShe`

## Samples

None recorded yet.

## Original software

- [Super Hires Editor](https://archive.org/details/d64_Super_Hires_Editor_1993_Vermes) (Vermes, 1993): a disk image
- [Super Hires Editor 1.2](https://www.zimmers.net/anonftp/pub/cbm/c64/graphics/editors/SuperHiresEditor-v1.2.prg) (3Lux, 1994)
- [Super Hires Editor 2.2](https://archive.org/download/Commodore_C64_TOSEC_2012_04_23/Commodore_C64_TOSEC_2012_04_23.zip/Commodore%20C64%20%5BTOSEC%20v2012-04-23%5D/Applications/Commodore%20C64%20-%20Applications%20-%20%5BPRG%5D%20%28TOSEC-v2012-04-14_CM%29/Super%20Hires%20Editor%20v2.2%20%281994-04-26%29%283Lux%29.zip) (3Lux, 26 April 1994): from TOSEC's collection

Which of them writes `.she` files isn't known.

## Related formats

- [Super-hires Editor I / II](../c/c64-super-hires-editor-i-ii.md): similar formats

## Technical specification

From RECOIL's source. After the load address (2 bytes) come the pixels, one bit each and 8 bytes per square. Version 1 has the colours of the squares at 1,058, the two layers of sprites at 1,190 and 1,446, and their colours at 3,238 and 3,239. Version 2 has the sprites at 4,034, the colours of the squares at 8,130 and a colour for each column of sprites at 8,634.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [recoil: `recoil.fu` line 12041](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L12041)
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu)
