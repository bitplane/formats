---
id: force-dzp
name: "Force DZP picture"
also_known_as: ["DZP"]
kinds: ["raster"]
extensions: ["dzp"]
mime_types: []
platforms: ["Windows"]
developers: ["Force"]
first_released: "<=1999"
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

# Force DZP picture

A picture with 256 colours or in full colour, packed with runs, from the visual novel maker Force.

## How to recognise it

There is no signature. The first four bytes are the number 24 or 8.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows it; the file must end in `.dzp` |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageDZP.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Force/ImageDZP.cs): header and runs

## Samples

None recorded yet.

## Original software

Not found. The titles of archive.org were searched for "Hajimete no Otsukai", and have no game of that name by Force. No site of the maker is known.

## Related formats

None known.

## Technical specification

All numbers have 4 bytes, the low byte first.

| Offset | Meaning |
|---|---|
| 0 | bits per pixel: 8 or 24 |
| 4 | width ÷ 4 |
| 8 | height ÷ 4 |
| 12 | palette (only with 8 bits), then the runs |

The palette has 256 colours of blue, green, red and an unused byte. A run is a pixel (one byte, or blue, green, red) and a count byte. The top row comes first, and runs go on from row to row.

## Open questions and notes

- The year is that of the oldest game named in the source of GARbro.
- A search of public code found only ports of this reader.

## Sources

- [GARbro, `ImageDZP.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Force/ImageDZP.cs)
