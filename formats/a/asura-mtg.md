---
id: asura-mtg
name: "Asura MTG picture"
also_known_as: ["MTG"]
kinds: ["raster"]
extensions: ["mtg"]
mime_types: []
platforms: ["Windows"]
developers: ["Asura"]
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

# Asura MTG picture

A plain picture in full colour with an optional plane for the opacity, used by the visual novel engine Asura.

## How to recognise it

There is no signature. GARbro goes by the ending `.mtg` and tests that the fourth number is 0 or 1.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageMTG.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Asura/ImageMTG.cs): header and pixels

## Samples

None recorded yet.

## Original software

None found. In December 2026 archive.org was searched for Asura as the maker, also in Japanese. The address of the maker's site was not found.

## Related formats

None known.

## Technical specification

The header has four numbers of 4 bytes, the low byte first.

| Offset | Meaning |
|---|---|
| 0x00 | width |
| 0x04 | height |
| 0x08 | length of the colour data |
| 0x0C | 1 = the opacity follows the colours |
| 0x10 | pixels: blue, green, red |

The opacity has one byte per pixel. The top row comes first in both parts, without padding.

## Open questions and notes

- A search of public code found only ports of this reader.

## Sources

- Date: no source
- [GARbro, `ImageMTG.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Asura/ImageMTG.cs)
