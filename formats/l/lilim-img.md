---
id: lilim-img
name: "LiLiM IMG hidden picture"
also_known_as: []
kinds: ["raster"]
extensions: ["img"]
mime_types: []
platforms: ["Windows"]
developers: ["LiLiM"]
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
needs: ["date", "samples", "original software"]
---

# LiLiM IMG hidden picture

A BMP or PNG file of the Japanese visual novel maker LiLiM in which the first 32 bytes are inverted, so that ordinary programs don't open it.

## How to recognise it

- BMP inside: the file starts with BD B2 (hex).
- PNG inside: the file starts with 76 AF B1 B8 (hex).

## Versions and variants

| Inside | Start of the file |
|---|---|
| [BMP](../b/bmp.md) | BD B2 |
| [PNG](../p/png.md) | 76 AF B1 B8 F2 F5 E5 F5 |

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows both |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageIMG.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Lilim/ImageIMG.cs)

## Samples

None recorded yet.

## Original software

Not found: archive.org was searched for the maker and its games. The web archive's list for lilim.com, the likely address of the maker, has no program.

## Related formats

- [LiLiM ABM picture](../l/lilim-abm.md) and [SYSD DBM picture](../s/sysd-dbm.md): other pictures of the same maker

## Technical specification

Every one of the first 32 bytes is inverted (XOR with 0xFF). The rest of the file isn't changed. After the 32 bytes are turned back, the file is an ordinary BMP or PNG file.

## Open questions and notes

- **One reader:** A search of public code found only ports of this reader.

## Sources

- Date: no source
- [GARbro, `ImageIMG.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Lilim/ImageIMG.cs)
