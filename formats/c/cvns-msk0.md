---
id: cvns-msk0
name: "Cvns engine mask (MSK0)"
also_known_as: ["MSK0"]
kinds: ["raster"]
extensions: ["msk"]
mime_types: []
platforms: ["Windows"]
developers: []
first_released: "<=2008"
date_basis: "sourced limit: the date of the oldest program that has it"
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

# Cvns engine mask (MSK0)

Grey pictures from the visual novel engine CVNS, later called CMVS, which the Japanese maker Purple Software uses. They serve as masks.

## How to recognise it

Starts with `MSK0`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows the picture |
| [Crass](https://github.com/shangjiaxuan/Crass-source) | unpacks the archives and turns the mask into a BMP; the source marks this part as not tested |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageMSK.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Cmvs/ImageMSK.cs)
- [Crass, `cmvs.cpp`](https://github.com/shangjiaxuan/Crass-source/blob/4aff113b98fc39fb85f64501ab47c580df779a3d/cui/cmvs/cmvs.cpp): dated August 2008; it also names the field at 4

## Samples

None recorded yet.

## Original software

No copy of a game or of the engine was found. The items of the Internet Archive were searched by the maker's name. The site of [Purple Software](https://purplesoftware.jp/) first asks for the visitor's age and was not searched.

## Related formats

- [CVNS engine picture PB2](../c/cvns-pb2.md) and [CMVS engine picture PB3](../c/cvns-pb3.md): the colour pictures of the engine

## Technical specification

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `MSK0` |
| 4 | 4 | place of the pixels; GARbro always starts at 16 |
| 8 | 4 | width |
| 12 | 4 | height |
| 16 | | one grey byte a pixel, top row first |

Numbers are little-endian. Nothing is packed.

## Open questions and notes

None recorded yet.

## Sources

- [GARbro, `ImageMSK.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Cmvs/ImageMSK.cs)
- [Crass, `cmvs.cpp`](https://github.com/shangjiaxuan/Crass-source/blob/4aff113b98fc39fb85f64501ab47c580df779a3d/cui/cmvs/cmvs.cpp)
