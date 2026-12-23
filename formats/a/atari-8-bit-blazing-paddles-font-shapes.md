---
id: atari-8-bit-blazing-paddles-font-shapes
name: "Atari 8-bit Blazing Paddles font / shapes"
also_known_as: ["Blazing Paddles CHR", "Blazing Paddles SHP"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["chr", "shp"]
mime_types: []
platforms: ["Atari 8-bit"]
developers: ["Baudville"]
first_released: "1984"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# Atari 8-bit Blazing Paddles font / shapes

Letters and ready-made drawings for Blazing Paddles, a drawing program by Baudville. They are stored as lines, not as pixels.

## How to recognise it

There is no signature. Fonts (`.chr`) have 3,072 bytes and shapes (`.shp`) have 1,024.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: draws the vector letters and shapes; 3,072 or 1,024 bytes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Blazing Paddles manual](https://www.atarimania.com/8bit/files/Blazing_Paddles.pdf), on using shapes; not on the files
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeBlazingPaddlesVectors`

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

From RECOIL's source. The file starts with a list of 2-byte addresses, little-endian, one per shape. They count from `7000` in fonts and from `7C00` in shape files. Each shape is a row of bytes. The two lowest bits give the direction (right, left, up, down) and the four highest the length, less one. `08` ends the shape.

## Open questions and notes

- Atarimania gives 1986 for the Atari version.

## Sources

- Date: [Blazing Paddles manual](https://www.atarimania.com/8bit/files/Blazing_Paddles.pdf) (copyright 1984)
- [recoil: `recoil.fu` line 19731](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L19731)
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeBlazingPaddlesVectors`
