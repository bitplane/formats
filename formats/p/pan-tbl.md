---
id: pan-tbl
name: "Pan TBL mask"
also_known_as: ["TBL/PAN"]
kinds: ["raster"]
extensions: ["tbl"]
mime_types: []
platforms: ["Windows"]
developers: ["Pan"]
first_released: "<=2000"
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

# Pan TBL mask

A plain mask with 256 levels from visual novels of the maker Pan.

## How to recognise it

The file starts with `tbl` and a zero.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows it in greys |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageTBL.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Pan/ImageTBL.cs): header and pixels
- [GARbro, `ArcPAN.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Pan/ArcPAN.cs): the archive of this maker, with the date

## Samples

None recorded yet.

## Original software

Not found. The titles on archive.org were searched for the known game, Judge August by Orange Mina (2000).

## Related formats

None known.

## Technical specification

Numbers have 4 bytes, the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | `tbl`, 0 |
| 0x04 | 8 | not known |
| 0x0C | 4 | width |
| 0x10 | 4 | height |
| 0x14 | | one byte per pixel, the top row first, without padding |

## Open questions and notes

- The year is that of the oldest game named in the source of GARbro.
- A search of public code found only ports of this reader.

## Sources

- [GARbro, `ImageTBL.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Pan/ImageTBL.cs)
- [GARbro, `ArcPAN.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Pan/ArcPAN.cs)
