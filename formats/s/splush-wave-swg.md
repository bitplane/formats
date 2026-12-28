---
id: splush-wave-swg
name: "Splush Wave SWG picture"
also_known_as: ["SWG"]
kinds: ["raster"]
extensions: ["swg"]
mime_types: []
platforms: ["Windows"]
developers: ["Splush Wave"]
first_released: "<=2003"
date_basis: "sourced limit: the year of the game"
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

# Splush Wave SWG picture

A picture with 8, 24 or 32 bits per pixel from Windows games of Splush Wave. Packed pictures use the methods of Photoshop files.

## How to recognise it

The file starts with `SWG` and a zero.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows it, plain and packed |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageSWG.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/SplushWave/ImageSWG.cs): header and packing
- [GARbro, `ArcDAT.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/SplushWave/ArcDAT.cs): the archive of this maker, with the date

## Samples

None recorded yet.

## Original software

Not found. Archive.org has nothing under the names of the game and its maker. A web search found no site of the maker.

## Related formats

- [PSD](../p/psd.md): has the same packing by rows

## Technical specification

Numbers in the header have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | `SWG`, 0 |
| 0x10 | 4 | place of the pixels, minus 10 hex |
| 0x14 | 4 | place of the palette, minus 10 hex. 0 = no palette |
| 0x20 | 2 | width |
| 0x22 | 2 | height |
| 0x28 | 1 | depth: 2 = 32 bits, otherwise 24 bits |
| 0x2F | 1 | not 0: packed |

The other bytes aren't known. A picture with a palette has 8 bits per pixel. The palette has 256 colours: blue, green, red, one unused byte.

**Plain pixels.** Blue, green, red and, with 32 bits, opacity. The bottom row comes first, without padding.

**Packed pixels.** They start with the method in 2 bytes, here with the high byte first. If the first two bytes are not `00 01`, there are 4 zero bytes in front of the method. The picture is divided into planes, one for each colour. Their number is the depth plus 2.

- Method 0: the planes are plain, in the order blue, green, red, opacity. The bottom row comes first.
- Method 1: the planes are in the order red, green, blue, opacity, and the top row comes first. In front stands a table with the packed length of every row of every plane, 2 bytes each, the high byte first. Then the rows follow. Each row is a chain of pieces that start with a byte n. If n is 80 hex or less, n + 1 plain bytes follow. If n is higher, one byte follows and is repeated 257 − n times.

## Open questions and notes

- The number of planes doesn't fit packed pictures with a palette: GARbro would read at least two planes for them. It isn't known if such pictures exist.
- The year is that of the oldest game named in the source of GARbro.
- A search of public code found only ports of this reader.

## Sources

- [GARbro, `ImageSWG.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/SplushWave/ImageSWG.cs)
- [GARbro, `ArcDAT.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/SplushWave/ArcDAT.cs)
