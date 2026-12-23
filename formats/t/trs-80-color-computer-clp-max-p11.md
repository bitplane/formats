---
id: trs-80-color-computer-clp-max-p11
name: "TRS-80 Color Computer CLP / MAX / P11"
also_known_as: []
kinds: ["raster"]
extensions: ["clp", "max", "p41", "pix", "p11", "grf"]
mime_types: []
platforms: ["TRS-80 Color Computer"]
developers: ["Colorware"]
first_released: "<=1985"
date_basis: "sourced limit: CoCo Max is sold in a magazine of August 1985"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["trs80Clp", "trs80P11", "trs80Star"]
opened_by: "open tool"
status: researched
needs: ["original software"]
---

# TRS-80 Color Computer CLP / MAX / P11

Pictures for the TRS-80 Color Computer (CoCo). `.max` belongs to CoCo Max, a paint program by Colorware.

## How to recognise it

| Extension | Size in bytes | Start of the file (hex) |
|---|---|---|
| `.max`, `.pix`, `.p41`, `.grf` | 6154, 6155, 6272 or 7168 | `00 18`, then `0E 00` at 3 |
| `.p11` | 3083 or 3243 | `00 0C`, then `0E 00` at 3 |
| `.clp` | 306 | `00 00 00 03 01 5E` |

From RECOIL.

## Versions and variants

| Extension | Picture |
|---|---|
| `.max`, `.pix`, `.p41`, `.grf` | 256x192 in black and white |
| `.p11` | 128x96 in four colours |
| `.clp` | clip art, 40x56 in black and white |

## What opens it

| Program | What it does |
|---|---|
| RECOIL | reads all of these; no writing |
| wuimg | reads `.clp`, and has an entry for `.max` |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [CoCo Max manual](https://colorcomputerarchive.com/repo/Documents/Manuals/Applications/CoCo%20Max%20%28Colorware%29.pdf), a scan

## Samples

- [dexvert samples: trs80Clp](https://sembiance.com/fileFormatSamples/image/trs80Clp/)
- [dexvert samples: trs80P11](https://sembiance.com/fileFormatSamples/image/trs80P11/)
- [dexvert samples: trs80Star](https://sembiance.com/fileFormatSamples/image/trs80Star/)

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

The first five bytes are a zero, the number of bytes of pixels (high byte first), and `0E 00`. The pixels follow without packing, one bit each, or two bits each in `.p11` files. In `.clp` files the header has 25 bytes and the last byte is `64`. From [RECOIL's `recoil.fu`, line 5410](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L5410).

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://archive.org/stream/rainbowmagazine-1985-08/The_Rainbow_Magazine_08_1985_djvu.txt>
- [recoil: `recoil.fu` line 5410](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L5410)
- [wuimg: `src/auto.c` line 719](https://codeberg.org/kaleido/wuimg/src/commit/aec302b3643344f4642f998a530eca14f59bec83/src/auto.c#L719)
