---
id: bef-alo
name: "BeF ALO"
also_known_as: []
kinds: ["raster"]
extensions: ["alo"]
mime_types: []
platforms: ["Windows"]
developers: ["BeF"]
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

# BeF ALO

A Windows bitmap whose first two bytes are missing their letters, from games by BeF.

## How to recognise it

The first two bytes are 0 where a bitmap has `BM`. The rest is a bitmap header.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows and writes the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageALO.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/BeF/ImageALO.cs)

## Samples

None recorded yet.

## Original software

None found. In December 2026 archive.org was searched for the maker and had no game of it. The web was searched for the site of the maker, without a result.

## Related formats

- [BMP](../b/bmp.md): the same file with its signature

## Technical specification

Put `42 4D` in place of the first two bytes and the file is a [BMP](../b/bmp.md).

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [GARbro, `ImageALO.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/BeF/ImageALO.cs)
