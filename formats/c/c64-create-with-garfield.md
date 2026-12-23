---
id: c64-create-with-garfield
name: "C64 Create with Garfield"
also_known_as: ["CWG"]
kinds: ["raster"]
extensions: ["cwg"]
mime_types: []
platforms: ["Commodore 64"]
developers: ["Ahead Designs"]
first_released: "1986"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["artworxDrawing"]
opened_by: "open tool"
status: researched
needs: ["original software", "samples"]
---

# C64 Create with Garfield

A cartoon picture made with Create with Garfield, a program for children with ready-made figures and backgrounds. Ahead Designs wrote it and Development Learning Materials published it.

## How to recognise it

There is no signature. The file has exactly 10,007 bytes. The extension is `.cwg`.

## Versions and variants

One version is known.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: plain multicolour bitmap |
| dexvert | identifies only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeIpt`

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [KoalaPainter](../k/koalapainter.md): the same mode of the computer, without the trick

## Technical specification

From RECOIL's source. After the load address (2 bytes) come 8,000 bytes of pixels, 2 bits each, and later 1,000 bytes with two colours for each square, 1,000 with a third colour and one byte for the background. A few bytes between the parts are not used. The picture has 160 × 200 pixels and 16 colours.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Create_with_Garfield>
- [recoil: `recoil.fu` line 10785](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L10785)
- [dexvert: `src/format/image/artworxDrawing.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/artworxDrawing.js)
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu)
