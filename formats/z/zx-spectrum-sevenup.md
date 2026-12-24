---
id: zx-spectrum-sevenup
name: "ZX Spectrum SevenuP"
also_known_as: []
kinds: ["raster"]
extensions: ["sev"]
mime_types: []
platforms: ["ZX Spectrum"]
developers: ["Metalbrain"]
first_released: "2002"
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

# ZX Spectrum SevenuP

Pictures and sprites from SevenuP, a drawing program for ZX Spectrum graphics. It runs on Windows and Linux.

## How to recognise it

The text `Sev` and a zero byte at the start.

## Versions and variants

| Program version | Date | What changed |
|---|---|---|
| 0.6 | September 2002 | masks |
| 0.8 | December 2002 | sprites with up to 32 frames |

Older versions of the program cannot open the newer files. From [the SevenuP news page](https://metalbrain.speccy.org/news-eng.htm).

## What opens it

| Program | What it does |
|---|---|
| RECOIL | reads the first frame of files without a mask; no writing |
| [SevenuP](https://github.com/pvmm/SevenuP) (source of the program itself, version 1.21) | reads and writes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [SevenuP news](https://metalbrain.speccy.org/news-eng.htm), with the changes to the format

- [SevenuP's `OpenFile.cpp`](https://github.com/pvmm/SevenuP/blob/96eb0fb8b4671bf43d4368a6f0a1817f4415a609/OpenFile.cpp): how the program itself loads and saves the files; a copy of version 1.21, changed to work with newer systems
- [RECOIL's `recoil.fu`, line 6888](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L6888): a reader

## Samples

None recorded yet.

## Original software

- [SevenuP](https://metalbrain.speccy.org/) for Windows and Linux, free software

## Related formats

- [ZX Spectrum screen](../s/scr-zx-spectrum.md)

## Technical specification

From the source of SevenuP. Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `Sev` and a zero byte |
| 4 | 2 | version of the format: the bytes 0 and 0, 0 and 6, or 0 and 8. SevenuP 1.21 always writes 0 and 8, and refuses all others |
| 6 | 2 | 1: no mask, 2: with a mask. Version 0.0 has only 1 |
| 8 | 2 | number of frames, less one: 0 to 31. Version 0.0 has only 0 |
| 10 | 2 | width in pixels, up to 256 |
| 12 | 2 | height in pixels, up to 192 |
| 14 | | the frames, one after the other |

A frame is made of squares of 8x8 pixels, row by row from the top left. The width and height are rounded up to whole squares. Each square has eight bytes of pixels, from the top row down with the highest bit on the left, and one colour byte as on the [ZX Spectrum screen](../s/scr-zx-spectrum.md).

If there are masks, each frame is followed by its own: the same squares with eight bytes each, without colours. RECOIL reads the same layout, but only the first frame and only files without masks. See [its source, line 6888](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L6888).

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://metalbrain.speccy.org/news-eng.htm>
- [recoil: `recoil.fu` line 6888](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L6888)
- <https://metalbrain.speccy.org/news-eng.htm>
- [SevenuP's `OpenFile.cpp`](https://github.com/pvmm/SevenuP/blob/96eb0fb8b4671bf43d4368a6f0a1817f4415a609/OpenFile.cpp)
