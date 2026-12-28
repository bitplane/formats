---
id: vector-06c-sprite
name: "Vector-06C sprite"
also_known_as: []
kinds: ["raster"]
extensions: ["spr"]
mime_types: []
platforms: ["Vector-06C"]
developers: []
first_released: "~1987"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "versions", "samples", "original software"]
---

# Vector-06C sprite

Full-screen pictures of 256 × 256 pixels in 16 colours for the Vector-06C, a Soviet home computer.

## How to recognise it

There is no signature. The first 16 bytes are the palette.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | reads the picture; since version 6.3.0 (August 2022) |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found yet.

## Samples

None recorded yet.

## Original software

The program was not found. The computer was looked for in the titles of archive.org. One [collection of games and programs](https://archive.org/details/GameBase_Vector_06C_2019) has packed files such as `spred.zip`, `spraite.zip` and `sespaint.zip`, which may be editors for such pictures. That is a guess from their names.

## Related formats

None recorded yet.

## Technical specification

From RECOIL's decoder.

- 16 bytes of palette: 3 bits for red, 3 for green and 2 for blue, with red in the lowest bits.
- The picture is packed and is read backwards, from the end of the file.
- Unpacked, it is four bit layers of 8,192 bytes each. They are stored in columns of 8 pixels.

## Open questions and notes

- Several other formats use the extension `.spr`; RECOIL tells them apart by their content.
- The date is an estimate. No source for it was found.

## Sources

- Date: no source
- [recoil: `recoil.fu` line 20850](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L20850)
- [RECOIL news](https://recoil.sourceforge.net/news.html)
