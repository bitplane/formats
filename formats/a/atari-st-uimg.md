---
id: atari-st-uimg
name: "Atari ST UIMG"
also_known_as: ["UIMG"]
kinds: ["raster"]
extensions: ["bp1", "bp2", "bp4", "bp6", "bp8", "c01", "c16", "c24", "c02", "c04", "c06", "c08", "c32"]
mime_types: []
platforms: ["Atari ST, Falcon"]
developers: []
first_released: "~2015"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["atariUIMG"]
opened_by: "open tool"
status: researched
needs: ["date", "samples", "original software"]
---

# Atari ST UIMG

A family of simple pictures for the Atari ST, TT and Falcon, with 1 to 32 bits per pixel. The extension says how the pixels are stored. Which program made them was not found.

## How to recognise it

The file starts with the letters `UIMG` and the byte 1.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| `.bp1`, `.bp2`, `.bp4`, `.bp6`, `.bp8` | not found | Bit planes, as in the Atari's screen memory | [RECOIL](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu) |
| `.c01` to `.c08` | not found | One byte per pixel; some files with 1, 2 or 4 bits pack several pixels in a byte | as above |
| `.c16` | not found | The Falcon's true colour, 16 bits | as above |
| `.c24`, `.c32` | not found | 8 bits each for red, green and blue; `.c32` has an unused byte in front | as above |

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: header with palette kind, depth and chunk kind |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeUimg`

## Samples

- [dexvert samples: atariUIMG](https://sembiance.com/fileFormatSamples/image/atariUIMG/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

From RECOIL's source. Numbers are big-endian.

| Offset | Size | Content |
|---|---|---|
| 0 | 4 | `UIMG` |
| 4 | 3 | byte 1, and 0 at offset 6 |
| 7 | 1 | kind of palette: 0 none, 1 for the ST, 2 for the TT (2 bytes per colour each), 3 for the Falcon (4), 4 for GEM (three numbers from 0 to 1000, 6 bytes) |
| 8 | 1 | bits per pixel |
| 9 | 1 | how pixels are stored: 0 bit planes, 1 bytes, 2 16-bit, 3 24-bit, 4 32-bit, 255 several pixels per byte |
| 10 | 4 | width and height |
| 14 | | the palette, with 2 to the power of the bits per pixel colours, then the pixels |

With bit planes the width has to be a multiple of 16. Groups of 16 pixels hold one word for each plane. Several pixels in a byte start with the highest bits. Nothing is packed.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [recoil: `recoil.fu` line 15116](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L15116)
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeUimg`
- [TrID definitions](https://mark0.net/soft-trid-e.html): `UIMG Atari Falcon bitmap`, from 23 files
