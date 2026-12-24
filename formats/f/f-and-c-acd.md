---
id: f-and-c-acd
name: "F&C ACD picture"
also_known_as: ["ACD"]
kinds: ["raster"]
extensions: ["acd"]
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

# F&C ACD picture

A packed picture with one grey byte per pixel, from the engine of the Japanese maker F&C. The sources don't say what it is used for; two similar files of the same maker are called masks.

## How to recognise it

The file starts with `ACD 1.00`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows the picture |
| [arc_unpacker](https://github.com/vn-tools/arc_unpacker) | unpacks it to PNG |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageACD.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/FC01/ImageACD.cs) and [`ArcMRG.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/FC01/ArcMRG.cs): the picture and the packing
- [arc_unpacker, `acd_image_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/fc01/acd_image_decoder.cc): the same

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [F&C MCG picture](../f/f-and-c-mcg.md): the colour picture of the same maker
- [F&C WM2 mask](../f/f-and-c-wm2.md) and [Cocktail Soft WMK mask](../c/cocktail-soft-wmk.md): masks that GARbro keeps in the same group

## Technical specification

All numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 8 | `ACD 1.00` |
| 0x08 | 4 | place of the data, at least 0x1C |
| 0x0C | 4 | packed size |
| 0x10 | 4 | unpacked size |
| 0x14 | 4 | width |
| 0x18 | 4 | height |

**First step.** LZSS with a window of 4,096 zeroes that is filled from 0xFEE. A flag byte serves eight steps, lowest bit first. 1 stands for a plain byte, 0 for a copy: a number of two bytes, whose low 12 bits are the place in the window and whose high 4 bits are the length less 3.

**Second step.** The result is a stream of bits, highest bit of each byte first, with one code for each pixel, top row first:

| Code | Grey value |
|---|---|
| `0` | 0 |
| `11` | 255 |
| `10` and 7 bits | 0 if the 7 bits are 0, else (value + 1) × 2.55 |

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [GARbro, `ImageACD.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/FC01/ImageACD.cs)
- [`ArcMRG.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/FC01/ArcMRG.cs)
- [arc_unpacker, `acd_image_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/fc01/acd_image_decoder.cc)
