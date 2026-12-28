---
id: frontier-works-ext
name: "Frontier Works EXT picture"
also_known_as: ["EXT", "EXT0"]
kinds: ["raster"]
extensions: ["ext"]
mime_types: []
platforms: ["Windows"]
developers: ["Frontier Works"]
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

# Frontier Works EXT picture

An unpacked picture with alpha from an engine of the Japanese maker Frontier Works.

## How to recognise it

The file starts with `EXT0`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageEXT.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/FrontierWorks/ImageEXT.cs): the only reader found. A search of public code found only ports of this reader.

## Samples

None recorded yet.

## Original software

Not found. The titles of archive.org were searched for the maker's name as creator. What is there does not show whether it uses this picture format.

## Related formats

None known.

## Technical specification

All numbers have the low byte first and are four bytes long.

| Offset | Meaning |
|---|---|
| 0x00 | `EXT0` |
| 0x0C | width |
| 0x10 | height |
| 0x24 | bits per pixel; the reader only takes 32 |
| 0x100 | the pixels: blue, green, red, alpha, top row first |

The sources say nothing about the rest of the header.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [GARbro, `ImageEXT.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/FrontierWorks/ImageEXT.cs)
