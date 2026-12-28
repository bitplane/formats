---
id: mink-gdf
name: "Mink GDF picture"
also_known_as: ["GDF", "BMP/GD"]
kinds: ["raster"]
extensions: ["gdf"]
mime_types: []
platforms: ["Windows"]
developers: ["Mink"]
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
needs: ["date", "documentation"]
---

# Mink GDF picture

A Windows bitmap of the visual novel maker Mink with other letters at the start.

## How to recognise it

The file starts with `GD`. The rest is a [BMP](../b/bmp.md) file.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageGDF.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Mink/ImageGDF.cs): which bytes are changed

## Samples

- [Wonpara Wars I and II](https://archive.org/details/wonpara-wars-complete): the RAR file has `.GDF` files in the folder `Wonpara_Wars_I/GDF`, such as `AAA.GDF`

## Original software

- [Wonpara Wars I and II](https://archive.org/details/wonpara-wars-complete) (Mink, 2000, Windows). Changed copy: patched and made to run without installing; no unchanged copy was found

This is a game for adults. It was not opened for this page.

## Related formats

- [BMP with other first letters](../m/mb-bitmap.md), [Brownie NGW bitmap](../b/brownie-ngw.md): bitmaps with other letters at the start
- [Mink packed bitmap](../m/mink-packed-bmp.md): a packed bitmap of the same maker

## Technical specification

Put `BM` in place of the first two bytes, `GD`. The result is a normal [BMP](../b/bmp.md) file.

## Open questions and notes

- The year is that of the oldest game named in the source of GARbro.
- A search of public code found only ports of this reader.

## Sources

- [GARbro, `ImageGDF.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Mink/ImageGDF.cs)
