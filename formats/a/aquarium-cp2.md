---
id: aquarium-cp2
name: "Aquarium CP2 picture"
also_known_as: ["CP2"]
kinds: ["raster"]
extensions: ["cp2"]
mime_types: []
platforms: ["Windows"]
developers: ["Aquarium"]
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

# Aquarium CP2 picture

A picture with 256 colours or in full colour, from the visual novel maker Aquarium. It can have a separate plane for the opacity.

## How to recognise it

The file starts with `CP2` and a zero.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageCP2.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Aquarium/ImageCP2.cs): header and unpacking

## Samples

None recorded yet.

## Original software

None found. In December 2026 archive.org was searched for Aquarium as the maker. The address of the maker's site was not found.

## Related formats

None known.

## Technical specification

All numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | `CP2` and a zero |
| 0x04 | 4 | width |
| 0x08 | 4 | height |
| 0x0C | 4 | bits per pixel: 8, 24 or 32 |
| 0x10 | 4 | not known |
| 0x14 | 4 | flags: lowest 4 bits not 0 = packed; bit 5 = with opacity |
| 0x18 | 8 | not known |
| 0x20 | | palette, pixels, opacity |

- With 8 bits a palette comes first: 256 colours of blue, green, red and an unused byte.
- Each row is filled up to a multiple of 32 pixels.
- The pixels are stored with the bottom row first, as blue, green, red (and an unused byte with 32 bits).
- The opacity has one byte per pixel, with the same row length, and starts with the top row.

**Packing.** Pixels and opacity are packed separately. Each part starts with the packed length in 4 bytes and another 4 bytes that aren't known. Then:

- A byte other than 0 is a plain byte.
- 0 and 0 is a plain 0.
- 0, a length from 1 to 255, and a 2-byte distance: copy that many bytes from earlier data. A distance of 1 is the byte just before. The copy may overlap itself.

## Open questions and notes

- GARbro has code for 16 bits in the part that joins colour and opacity, but refuses such files before it gets there.
- A search of public code found only ports of this reader.

## Sources

- Date: no source
- [GARbro, `ImageCP2.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Aquarium/ImageCP2.cs)
