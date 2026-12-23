---
id: atari-8-bit-antic-gtia-screen-dump
name: "Atari 8-bit ANTIC / GTIA screen dump"
also_known_as: ["Graphics 7", "Graphics 8", "Graphics 9", "Graphics 10", "Graphics 11"]
kinds: ["raster"]
extensions: ["gr7", "gr8", "gr9", "g10", "g11", "pic"]
mime_types: []
platforms: ["Atari 8-bit"]
developers: []
first_released: "1979"
date_basis: "sourced limit: the year the computer came out"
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

# Atari 8-bit ANTIC / GTIA screen dump

The memory of the screen of an Atari 8-bit computer, saved as it is. Many programs did this, and the extension tells which screen mode it was.

## How to recognise it

There is no signature. The length is a multiple of 40 bytes, plus the colours in some kinds. Some files have a 6-byte load header.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| `.gr7` | not found | up to 160 × 120, 4 colours; 4 colour bytes at the end | [RECOIL](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu) |
| `.gr8`, `.pic` | not found | up to 320 × 240, 2 colours | as above |
| `.gr9` | not found | up to 80 × 240, 16 shades | as above |
| `.g10` | not found | up to 80 × 240, 9 colours; 9 colour bytes at the end | as above |
| `.g11` | not found | up to 80 × 240, 16 colours | as above |

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: plain screen memory, with colours when the file holds them |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeGr7` to `DecodeGr9`, `DecodeG10`, `DecodeG11`

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

From RECOIL's source. Every row has 40 bytes, from the top left. Graphics 8 uses one bit per pixel, Graphics 7 two bits and Graphics 9, 10 and 11 four bits.

## Open questions and notes

- The date is that of the computer, not of any program that saved such files.

## Sources

- Date: <https://en.wikipedia.org/wiki/Atari_8-bit_computers>
- [recoil: `recoil.fu` line 16528](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L16528)
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu)
