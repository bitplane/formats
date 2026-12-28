---
id: studio-nabe-ypf
name: "Studio Nabe YPF picture"
also_known_as: ["YPF"]
kinds: ["raster"]
extensions: ["ypf"]
mime_types: []
platforms: ["Windows"]
developers: ["Studio Nabe Bugyou"]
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

# Studio Nabe YPF picture

A plain picture with 24 bits per pixel, with or without opacity, from the visual novel maker Studio Nabe Bugyou.

## How to recognise it

There is no signature. GARbro goes by the ending `.ypf` and by the first byte, 1 or 3.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | has a reader for it, but only builds made for testing use it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageYPF.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Nabe/ImageYPF.cs): header and pixels

## Samples

None recorded yet.

## Original software

Not found. Archive.org has nothing under the names of the game and its maker. A web search found no site of the maker.

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 1 | 1 = 24 bits, 3 = 24 bits and opacity |
| 0x01 | 3 | not known |
| 0x04 | 4 | width |
| 0x08 | 4 | height |
| 0x0C | 4 | not known |
| 0x10 | | pixels: blue, green, red |

With kind 3 the opacity follows after all pixels, one byte for each. The top row comes first in both parts, without padding.

## Open questions and notes

- The [archives of the YU-RIS engine](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/YuRis/ArcYPF.cs) have the ending `.ypf` too. They are something else.
- A search of public code found only ports of this reader.

## Sources

- Date: no source
- [GARbro, `ImageYPF.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Nabe/ImageYPF.cs)
