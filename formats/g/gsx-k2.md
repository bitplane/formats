---
id: gsx-k2
name: "GSX K2 bitmap"
also_known_as: ["K2"]
kinds: ["raster"]
extensions: ["k2"]
mime_types: []
platforms: ["Windows"]
developers: ["Toyo GSX"]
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

# GSX K2 bitmap

A Windows bitmap packed with an LZ method, used by the visual novel engine GSX.

## How to recognise it

The file starts with `K2`, then the bits per pixel (1, 4, 8, 15, 16, 24 or 32) and a zero.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | unpacks and shows it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageK2.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Gsx/ImageK2.cs): header and unpacking

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [GSX K4 picture](../g/gsx-k4.md): the later format of the same engine
- [BMP](../b/bmp.md): the format inside

## Technical specification

All numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 2 | `K2` |
| 0x02 | 2 | bits per pixel |
| 0x04 | 2 | not known |
| 0x06 | 4 | unpacked length |
| 0x0A | 8 | not known |
| 0x12 | 4 | where the data bits start, counted from offset 6 |
| 0x16 | | control bits |

The unpacked data are a whole [BMP](../b/bmp.md) file.

There are two streams of bits, control and data. Both are read from the highest bit of each byte, and values in the data stream aren't aligned to bytes.

| Control bits | Data bits | Meaning |
|---|---|---|
| 1 | 8 | a plain byte |
| 01 | 14, then 4 | copy: distance, then length − 3 |
| 00 | 9, then 3 | copy: distance, then length − 2 |

A distance of 0 is the byte just before. The copy may overlap itself.

## Open questions and notes

- A search of public code found only ports of this reader.

## Sources

- Date: no source
- [GARbro, `ImageK2.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Gsx/ImageK2.cs)
