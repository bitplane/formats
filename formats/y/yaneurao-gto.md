---
id: yaneurao-gto
name: "Yaneurao GTO picture"
also_known_as: ["GTO"]
kinds: ["raster"]
extensions: ["gto"]
mime_types: []
platforms: ["Windows"]
developers: ["Apple Pie"]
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

# Yaneurao GTO picture

A BMP picture with every byte changed in the same way, from Windows visual novels. In GARbro it stands with the formats of the Yaneurao engine.

## How to recognise it

The file starts with `NY`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageGTO.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Yaneurao/ImageGTO.cs): the whole format, with the date

## Samples

None recorded yet.

## Original software

Not found. archive.org was searched for Seishun Ouka, the game that GARbro names, and for the maker Apple Pie.

## Related formats

None known.

## Technical specification

The file has no header of its own. Take 12 (0C hex) away from every byte, and it is a whole [BMP](../b/bmp.md) file. So `BM` becomes `NY` in the file.

## Open questions and notes

- The year is that of the oldest game named in the source of GARbro.
- A search of public code found only ports of this reader.

## Sources

- [GARbro, `ImageGTO.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Yaneurao/ImageGTO.cs)
