---
id: f-and-c-wm2
name: "F&C WM2 mask"
also_known_as: ["WM2"]
kinds: ["raster"]
extensions: ["wm2"]
mime_types: []
platforms: ["Windows"]
developers: ["F&C"]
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

# F&C WM2 mask

A mask with one grey byte per pixel, from the Japanese maker F&C. Empty ends of the rows are left out.

## How to recognise it

The file starts with `2.0` and a zero byte.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageWM2.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/FC01/ImageWM2.cs): the only reader found. A search of public code found only ports of this reader.

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Cocktail Soft WMK mask](../c/cocktail-soft-wmk.md): another mask
- [F&C ACD picture](../f/f-and-c-acd.md): another grey picture of the same maker

## Technical specification

All numbers have the low byte first and are four bytes long.

| Offset | Meaning |
|---|---|
| 0 | `2.0` and zero |
| 4 | width |
| 8 | height |
| 12 | table with 16 bytes for each row |
| 12 + 16 × height | the pixels |

An entry of the table has four numbers: whether the row has pixels (0 means no), the first pixel, how many follow, and their place, counted from the end of the table. Everything else is 0.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [GARbro, `ImageWM2.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/FC01/ImageWM2.cs)
