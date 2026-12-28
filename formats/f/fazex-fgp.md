---
id: fazex-fgp
name: "FazeX FGP picture"
also_known_as: ["FGP", "FAZEX_GRAPHIC_FILE"]
kinds: ["raster"]
extensions: ["fgp"]
mime_types: []
platforms: ["Windows"]
developers: ["Malt"]
first_released: "<=2001"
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

# FazeX FGP picture

A picture with opacity of the visual novel engine FazeX ADV System, packed with LZSS as four separate planes.

## How to recognise it

The file starts with `FAZEX_GRAPHIC_FILE`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageFGP.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/FazeX/ImageFGP.cs): header and planes

## Samples

None recorded yet.

## Original software

Not found. The titles of archive.org were searched for "FazeX", and for "Emblem" together with "Malt". No site of the maker is known.

## Related formats

None known.

## Technical specification

All numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 18 | `FAZEX_GRAPHIC_FILE` |
| 0x12 | 1 | not known |
| 0x13 | 4 | width |
| 0x17 | 4 | height |
| 0x1B | | packed data |

LZSS uses a window of 4,096 bytes, filled with zeroes, with writing started at 0xFEE. A flag byte, read from the lowest bit, says for eight items whether each is a plain byte (1) or a copy (0). A copy is two bytes: the low 8 bits of the place in the window, then the high 4 bits of the place (upper half) and the length less 3 (lower half).

The unpacked data are four planes with one byte per pixel: blue, green, red, and transparency (0 = solid, 255 = clear). The bottom row comes first.

## Open questions and notes

- The year is that of the oldest game named in the source of GARbro.
- A search of public code found only ports of this reader.

## Sources

- [GARbro, `ImageFGP.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/FazeX/ImageFGP.cs)
