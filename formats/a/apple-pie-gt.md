---
id: apple-pie-gt
name: "Apple Pie GT picture"
also_known_as: ["GT"]
kinds: ["raster"]
extensions: ["gt"]
mime_types: []
platforms: ["Windows"]
developers: ["Apple Pie"]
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
needs: ["date", "samples", "documentation", "original software"]
---

# Apple Pie GT picture

A picture of the visual novel maker Apple Pie. It is grey, in full colour, or in full colour with opacity, where long clear parts are left out.

## How to recognise it

The file starts with `GT` and the byte 10 (hex). The fourth byte is 01, 06 or 0B in the files that GARbro knows.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows all three kinds |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageGT.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/ApplePie/ImageGT.cs): header and pixels

## Samples

None recorded yet.

## Original software

- [Metal Mover Jastrike](https://archive.org/details/metal-mover-jastrike), Apple Pie, August 1995, for the PC-98
- [Dengeki Division](https://archive.org/details/dengeki-division), Apple Pie, November 1993, for the PC-98

The format is known from games for Windows. Whether these games for the PC-98 hold files of the kind was not checked. The address of the maker's site was not found.

## Related formats

None known.

## Technical specification

All numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 3 | `GT`, 10 hex |
| 3 | 1 | flags: bit 3 = with opacity; bits 0 and 1 = 01: grey |
| 4 | 2 | width |
| 6 | 2 | height |
| 8 | 4 | where the pixels start |

- Grey: one byte per pixel.
- Colour: blue, green, red. No padding.
- With opacity: pairs of runs until the picture is full. A 4-byte number says how many clear pixels to skip. Another 4-byte number says how many pixels follow, with blue, green, red, opacity each. The runs go on from row to row.

The top row comes first.

## Open questions and notes

- A search of public code found only ports of this reader.

## Sources

- Date: no source
- [GARbro, `ImageGT.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/ApplePie/ImageGT.cs)
