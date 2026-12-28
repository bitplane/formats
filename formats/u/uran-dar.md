---
id: uran-dar
name: "Uran DAR picture"
also_known_as: ["DAR"]
kinds: ["raster"]
extensions: ["dar"]
mime_types: []
platforms: ["Windows"]
developers: ["Uran"]
first_released: "<=1997"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "documentation"]
---

# Uran DAR picture

A picture with 8 or 24 bits per pixel from Windows visual novels of the maker Uran. Only the used part of each row is stored.

## How to recognise it

The file starts with `DAR:8`, then a byte 0 or 1.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows the first picture of the file |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageDAR.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Uran/ImageDAR.cs): the whole format, with the date

## Samples

None recorded yet.

## Original software

- [College Terra Story](https://archive.org/details/college-terra-story-1998-pc_202205), Uran, published by KID, 28 August 1998, Windows, disc image. Not checked that it has this format
- [College Terra Story](https://archive.org/details/college_terra_story), the same game, another copy of the disc

## Related formats

- [Uran NCL picture](../u/uran-ncl.md): another picture of this maker

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 5 | `DAR:8` |
| 0x05 | 1 | version, 0 or 1 |
| 0x06 | 2 | number of pictures |
| 0x08 | 4 | not known |
| 0x0C | 1024 | 256 colours: blue, green, red, one unused byte |
| 0x40C | 2 | only in version 1: length of the next header |

Then comes the header of the first picture. In version 0 it has 8 bytes:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | width |
| 2 | 2 | height |
| 4 | 2 | length of a stored row in bytes |
| 6 | 2 | not known |
| 8 | 4 | two numbers with sign, not known. Only if the header has 14 bytes or more |
| 12 | 2 | height again |
| 14 | 1 | a count c. Only if the header has 16 bytes or more |
| 14 + c | 1 | bits per pixel, 8 or 24. Only if the header has at least c + 18 bytes. Otherwise it is 8 bits |

The rows follow, the bottom one first. Every row has the same stored length. It starts with 2 bytes with sign: the place in the row where the pixels begin, in bytes. Then come 2 bytes with the number of bytes, then the pixels. What is not stored has the value 0. Pixels of 24 bits are blue, green, red.

## Open questions and notes

- GARbro reads only the first picture. How the next ones follow isn't shown.
- The year is that of the oldest game named in the source of GARbro.
- A search of public code found only ports of this reader.

## Sources

- [GARbro, `ImageDAR.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Uran/ImageDAR.cs)
