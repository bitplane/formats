---
id: geobench-picture
name: "GEOBENCH picture (PIC)"
also_known_as: ["GBPC"]
kinds: ["raster"]
extensions: ["pic"]
mime_types: []
platforms: ["Amstrad CPC", "MSX", "Amstrad PCW", "AgonLight2"]
developers: ["salvogendut"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date"]
---

# GEOBENCH picture (PIC)

Pictures of GEOBENCH, a new desktop with windows for old home computers. The desktop runs on the Amstrad CPC, the MSX2, the Amstrad PCW and the AgonLight2. Pictures with 4 colours can be moved between the computers. Those with 16 are for the MSX2 only.

## How to recognise it

The file starts with `GBPC` and the byte 2.

## Versions and variants

| Mode | Picture |
|---|---|
| 1 | 4 colours, for all computers |
| 7 | 16 colours, only for Screen 7 of the MSX2 |

The MSX2 and the PCW read old files with mode 6 like mode 1.

## What opens it

| Program | What it does |
|---|---|
| [GEOBENCH](https://github.com/salvogendut/geobench) (open source) | the desktop; its Paint program changes the pictures |
| [`picconv.py`](https://github.com/salvogendut/geobench/blob/3592f4dd9ee0cf7c308a87bd16b40761b89acda6/tools/picconv.py) | turns PNG files into such pictures |

## Documentation

- [The PIC format](https://github.com/salvogendut/geobench/blob/3592f4dd9ee0cf7c308a87bd16b40761b89acda6/docs/PIC_FORMAT.md), by the maker
- [About GEOBENCH](https://github.com/salvogendut/geobench/blob/3592f4dd9ee0cf7c308a87bd16b40761b89acda6/docs/ABOUT.md)

## Samples

The [source of GEOBENCH](https://github.com/salvogendut/geobench) has pictures in its `PICS` folders. They were not opened for this page.

## Original software

None recorded yet.

## Related formats

- [GeoPaint](../g/geopaint.md): pictures of GEOS, the desktop that this one looks up to
- [Amstrad CPC screen dump](../a/amstrad-cpc-screen-dump.md): pictures of the CPC as they lie in memory

## Technical specification

From the maker's description. Numbers are little-endian.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `GBPC` |
| 4 | 1 | version, 2 |
| 5 | 1 | mode |
| 6 | 2 | width |
| 8 | 2 | height |
| 10 | 4 | the CPC's numbers for the 4 colours |
| 14 | | pixels, row by row from the top, not packed |

**Mode 1.** A byte holds 4 pixels, as in Mode 1 of the CPC. The low bits of their colours stand in bits 7 to 4, the high bits in bits 3 to 0.

**Mode 7.** A byte holds 2 pixels, the left one in the high half. The width is a multiple of 4. The viewer takes pictures up to 512 by 255, in files smaller than 64 KB. Colours 0 to 3 are those of the desktop, 4 to 15 are fixed.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [The PIC format](https://github.com/salvogendut/geobench/blob/3592f4dd9ee0cf7c308a87bd16b40761b89acda6/docs/PIC_FORMAT.md)
- [About GEOBENCH](https://github.com/salvogendut/geobench/blob/3592f4dd9ee0cf7c308a87bd16b40761b89acda6/docs/ABOUT.md)
