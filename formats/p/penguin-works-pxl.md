---
id: penguin-works-pxl
name: "Penguin Works PXL picture"
also_known_as: ["PXL"]
kinds: ["raster"]
extensions: ["pxl"]
mime_types: []
platforms: ["Windows"]
developers: ["Penguin Works"]
first_released: "<=2002"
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

# Penguin Works PXL picture

A plain picture with 24 bits per pixel from the visual novel maker Penguin Works.

## How to recognise it

There is no signature. The length of the file is width × height × 3 + 8.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImagePXL.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/PenguinWorks/ImagePXL.cs): header and pixels
- [GARbro, `ArcPAC.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/PenguinWorks/ArcPAC.cs): the archive of this maker, with the date

## Samples

None recorded yet.

## Original software

- [Ryouki no Ori: Chapter 4](https://archive.org/details/ryouki-no-ori-4) (Penguin Works, 2002, Windows). Changed copy: patched in December 2023, by its description; no unchanged copy was found
- [Aoki Shinjuku](https://archive.org/details/aoki-shinjuku) (Penguin Works, published by Nihon Plantech, 25 August 1999, Windows)

## Related formats

None known.

## Technical specification

- 0x00, 4 bytes: width, low byte first
- 0x04, 4 bytes: height, low byte first
- 0x08: pixels: blue, green, red; the bottom row first, without padding

## Open questions and notes

- The year is that of the oldest game named in the source of GARbro.
- A search of public code found only ports of this reader.

## Sources

- [GARbro, `ImagePXL.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/PenguinWorks/ImagePXL.cs)
- [GARbro, `ArcPAC.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/PenguinWorks/ArcPAC.cs)
