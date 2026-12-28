---
id: rina-rad
name: "Rina RAD picture"
also_known_as: ["RAD"]
kinds: ["raster"]
extensions: ["rad"]
mime_types: []
platforms: ["Windows"]
developers: ["Rina"]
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

# Rina RAD picture

A picture of 640 × 480 pixels, with or without opacity, from Windows visual novels made with the Rina engine.

## How to recognise it

The file starts with `RAD` or `RA0`, then a zero.

## Versions and variants

| First bytes | Pixels |
|---|---|
| `RAD` | plain |
| `RA0` | runs of black are packed |

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows both kinds |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageRAD.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Rina/ImageRAD.cs): both kinds, with the date

## Samples

None recorded yet.

## Original software

Not found. The titles on archive.org have no copy of Angel Gather (Gipsy, 2003), the game that GARbro names.

## Related formats

None known.

## Technical specification

The size is always 640 × 480. The pixels start at offset 4 as blue, green, red. After them the opacity can follow, one byte for each pixel.

**Packed kind.** Three bytes are one pixel. If all three are 0, one more byte follows: the number of black pixels in all. The opacity, if it is there, comes in pairs of two bytes: a value, then how many pixels have it.

The bottom row comes first in both parts.

## Open questions and notes

- The year is that of the oldest game named in the source of GARbro.
- A search of public code found only ports of this reader.

## Sources

- [GARbro, `ImageRAD.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Rina/ImageRAD.cs)
