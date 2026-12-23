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

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [SevenuP news](https://metalbrain.speccy.org/news-eng.htm), with the changes to the format

The layout comes from RECOIL.

## Samples

None recorded yet.

## Original software

- [SevenuP](https://metalbrain.speccy.org/) for Windows and Linux, free software

## Related formats

- [ZX Spectrum screen](../s/scr-zx-spectrum.md)

## Technical specification

Low byte first. The number of extra frames is at 8, the width at 10, the height at 12, and the picture starts at 14. It is stored in squares of 8x8 pixels. Each has eight bytes for the pixels and one for the two colours. From [RECOIL's `recoil.fu`, line 6888](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L6888).

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://metalbrain.speccy.org/news-eng.htm>
- [recoil: `recoil.fu` line 6888](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L6888)
- <https://metalbrain.speccy.org/news-eng.htm>
