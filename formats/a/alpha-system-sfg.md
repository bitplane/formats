---
id: alpha-system-sfg
name: "Alpha System SFG picture"
also_known_as: ["SFG"]
kinds: ["raster"]
extensions: ["sfg"]
mime_types: []
platforms: ["Windows"]
developers: ["Alpha System"]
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

# Alpha System SFG picture

A plain picture with 256 colours or with full colour and opacity, from the Japanese maker Alpha System.

## How to recognise it

There is no signature. The first two bytes are 1 or 4, and the length must fit: width × height × that number + 8, with 1,024 more for the palette if it is 1.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageSFG.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/AlphaSystem/ImageSFG.cs): header, palette and pixels

## Samples

None recorded yet.

## Original software

- [Shikigami no Shiro EX](https://archive.org/details/shikigami-no-shiro-ex), August 2002; the item does not name the platform
- [Shikigami no Shiro 2](https://archive.org/details/shiki2), for Windows

Both are games of the maker, who writes the name Alfa System. Whether they hold SFG files was not checked. The address of the maker's site was not found.

## Related formats

None known.

## Technical specification

All numbers have 2 bytes, the low byte first.

| Offset | Meaning |
|---|---|
| 0 | bytes per pixel: 1 or 4 |
| 2 | width |
| 4 | height |
| 6 | not known |
| 8 | palette or pixels |

With one byte per pixel, 256 colours come first: blue, green, red, opacity. With four bytes the pixels are blue, green, red, opacity. The top row comes first and there is no padding.

## Open questions and notes

- A search of public code found only ports of this reader.

## Sources

- Date: no source
- [GARbro, `ImageSFG.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/AlphaSystem/ImageSFG.cs)
