---
id: emic-mwp
name: "Emic MWP picture"
also_known_as: ["MWP", "TEYL"]
kinds: ["raster"]
extensions: ["mwp"]
mime_types: []
platforms: ["Windows"]
developers: []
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

# Emic MWP picture

A picture without packing from visual novels that use the Emic engine. The name of the engine is from GARbro; arc_unpacker keeps the format under Almond Collective.

## How to recognise it

Starts with `MWP` and the byte 10 (hex), or with `TEYL`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows both kinds |
| [arc_unpacker](https://github.com/vn-tools/arc_unpacker) | converts files that start with `TEYL` |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageMWP.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Emic/ImageMWP.cs)
- [arc_unpacker, `teyl_image_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/almond_collective/teyl_image_decoder.cc)

## Samples

None recorded yet.

## Original software

No game or copy of the engine was found. The items of the Internet Archive were searched by the name Almond Collective.

## Related formats

None known.

## Technical specification

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `MWP` and 10 (hex), or `TEYL` |
| 4 | 4 | width, low byte first |
| 8 | 4 | height |
| 12 | | the pixels: B, G, R, alpha, from the top row down |

## Open questions and notes

- No difference between the two beginnings is known.

## Sources

- Date: no source
- [GARbro, `ImageMWP.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Emic/ImageMWP.cs)
- [arc_unpacker, `teyl_image_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/almond_collective/teyl_image_decoder.cc)
