---
id: atari-st-uimg
name: "Atari ST UIMG"
also_known_as: ["UIMG"]
kinds: ["raster"]
extensions: ["bp1", "bp2", "bp4", "bp6", "bp8", "c01", "c16", "c24", "c02", "c04", "c06", "c08", "c32"]
mime_types: []
platforms: ["Atari ST", "Atari Falcon"]
developers: ["mikrosk"]
first_released: ">=2022"
date_basis: "sourced limit: the year of the first version of the program"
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

A family of simple pictures for the Atari ST, TT and Falcon, with 1 to 32 bits per pixel. The extension says how the pixels are stored. It is the own format of uConvert, an open converter for the command line by mikrosk.

## How to recognise it

The file starts with the letters `UIMG`. In the example of the manual the bytes `01 00` for the version follow.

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
| [uConvert](https://github.com/mikrosk/uconvert) | open converter for the command line that the format belongs to; writes these files from other pictures and reads them |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [uConvert's manual](https://github.com/mikrosk/uconvert/blob/f2f61e960aaf0d4eedd4ece4214d2b0766db77f6/README.md), by mikrosk, its maker: the whole header and the kinds of palettes.
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeUimg`

## Samples

- [dexvert samples: atariUIMG](https://sembiance.com/fileFormatSamples/image/atariUIMG/)

## Original software

[uConvert](https://github.com/mikrosk/uconvert), with its source; the viewer `ushow` for the Atari is in the same repository.

## Related formats

None recorded yet.

## Technical specification

From uConvert's manual and RECOIL's source. Numbers are big-endian.

| Offset | Size | Content |
|---|---|---|
| 0 | 4 | `UIMG` |
| 4 | 2 | version: one byte before the point and one after it, `01 00` in the manual's example. RECOIL doesn't look at it |
| 6 | 2 | the lowest 3 bits are the kind of palette, see below |
| 8 | 1 | bits per pixel: 1, 2, 4, 6, 8, 16, 24 or 32 |
| 9 | 1 | bytes per pixel: 1 to 4. 0 means bit planes, and −1 (`FF`) several pixels in a byte |
| 10 | 2 | width |
| 12 | 2 | height |
| 14 | | the palette, if there is one, with 2 to the power of the bits per pixel colours; then the pixels |

Width and height are 0 in a file that holds only a palette.

| Palette | Size of a colour | Bits of a colour |
|---|---|---|
| 0 | | no palette |
| 1, ST and STE | 2 | `0000 rRRR gGGG bBBB`; on the STE the small letter is the lowest bit |
| 2, TT | 2 | `0000 RRRR GGGG BBBB` |
| 3, Falcon | 4 | `RRRRRRrr GGGGGGgg 00000000 BBBBBBbb` |
| 4, VDI | 6 | three numbers from 0 to 1000 for red, green and blue. The colours are in the order of GEM's pens |

With bit planes the width has to be a multiple of 16. Groups of 16 pixels hold one word for each plane. Several pixels in a byte start with the highest bits. 16 bits per pixel are red 5, green 6 and blue 5, the highest first. Nothing is packed.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [recoil: `recoil.fu` line 15116](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L15116)
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeUimg`
- [TrID definitions](https://mark0.net/soft-trid-e.html): `UIMG Atari Falcon bitmap`, from 23 files
- [uConvert's manual](https://github.com/mikrosk/uconvert/blob/f2f61e960aaf0d4eedd4ece4214d2b0766db77f6/README.md)
- Date: the [first commits of uConvert's repository](https://github.com/mikrosk/uconvert/commits/master/) are from May 2022
