---
id: c64-super-hires-studio
name: "C64 Super Hires Studio"
also_known_as: []
kinds: ["raster"]
extensions: ["shs"]
mime_types: []
platforms: ["Commodore 64"]
developers: ["Rascal (Sun Designs)"]
first_released: "~1996"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# C64 Super Hires Studio

A detailed picture for the Commodore 64. Movable objects (sprites) lie over the middle of the picture and add colours there.

## How to recognise it

There is no signature. The file has exactly 14,338 bytes. The extension is `.shs`.

## Versions and variants

One version is known.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: one size, 14,338 bytes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeShs`

## Samples

None recorded yet.

## Original software

- [Super Hires Studio](https://www.zimmers.net/anonftp/pub/cbm/c64/graphics/editors/SuperHiresStudio.sfx) (Rascal of Sun Designs): with the source of a program that shows the pictures

## Related formats

- [Super Hires Editor](../c/c64-super-hires-editor.md): a similar format

## Technical specification

From RECOIL's source. After the load address (2 bytes) come the pixels, 320 × 200 with one bit each. Two layers of sprites are at 8,194 and 10,242 and cover 96 × 168 pixels, with a colour for each sprite column at 8,002 and 8,006. The table with two colours per square is at 13,314.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [recoil: `recoil.fu` line 11921](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L11921)
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu)
