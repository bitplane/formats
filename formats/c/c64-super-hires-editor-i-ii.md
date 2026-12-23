---
id: c64-super-hires-editor-i-ii
name: "C64 Super-hires Editor I / II"
also_known_as: []
kinds: ["raster"]
extensions: ["sh1", "sh2"]
mime_types: []
platforms: ["Commodore 64"]
developers: []
first_released: "~1993"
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

# C64 Super-hires Editor I / II

A small, detailed picture for the Commodore 64. Movable objects (sprites) lie on top of the picture and give each square more than its usual two colours.

## How to recognise it

There is no signature. The extension is `.sh1` or `.sh2`. Plain files have 14,770 bytes.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| I (`.sh1`) | not found | 96 × 168 pixels, with two layers of sprites | [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu) |
| II (`.sh2`) | not found | 192 × 168 pixels, with one layer | as above |

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: plain and packed, one decoder each |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeSh1` and `DecodeSh2`

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Super Hires Editor](../c/c64-super-hires-editor.md): another format of this kind

## Technical specification

From RECOIL's source. The picture has one bit per pixel and two colours for each square. Each sprite, 24 pixels wide, has one colour of its own. In a packed file the first byte is a mark for repeated bytes. Unpacked, the pixels come first.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source that could be opened; the first survey named <https://csdb.dk/release/?id=128082>, a site that refuses automated readers
- [recoil: `recoil.fu` line 11970](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L11970)
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu)
