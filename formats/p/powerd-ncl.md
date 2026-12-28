---
id: powerd-ncl
name: "Powerd NCL picture"
also_known_as: ["NCL", "CELL"]
kinds: ["raster"]
extensions: ["ncl"]
mime_types: []
platforms: ["Windows"]
developers: ["Powerd"]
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

# Powerd NCL picture

One or two BMP pictures behind a header, from Windows games of the maker Powerd. The second one is the opacity.

## How to recognise it

The file starts with `CELL`, then the bytes `00 01 01 00`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows it, with the opacity |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageNCL.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Powerd/ImageNCL.cs): header and both bitmaps, with the date

## Samples

None recorded yet.

## Original software

Not found. The titles on archive.org have no game of Powerd, such as Fight! Makoto, and the web archive's list for powerd.co.jp is empty.

## Related formats

- [Uran NCL picture](../u/uran-ncl.md): another picture with the same ending

## Technical specification

Numbers have 4 bytes, the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | `CELL` |
| 0x04 | 4 | `00 01 01 00` |
| 0x08 | 16 | not known |
| 0x18 | 4 | width |
| 0x1C | 4 | height |
| 0x20 | 4 | not known |
| 0x24 | | a whole [BMP](../b/bmp.md) file |

A second BMP can follow right after the first. Its greys are the opacity.

## Open questions and notes

- The year is that of the oldest game named in the source of GARbro.
- A search of public code found only ports of this reader.

## Sources

- [GARbro, `ImageNCL.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Powerd/ImageNCL.cs)
