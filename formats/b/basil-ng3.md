---
id: basil-ng3
name: "BasiL NG3"
also_known_as: []
kinds: ["raster"]
extensions: ["ng3"]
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

# BasiL NG3

Pictures with 24 bits a pixel from games that run on the BasiL engine. A palette of 256 common colours saves space, but pixels outside of it are possible.

## How to recognise it

Starts with `NG3` and a zero byte.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows the picture |
| [Crass](https://github.com/shangjiaxuan/Crass-source) | turns the picture into a BMP |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageNG3.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Basil/ImageNG3.cs)
- [Crass, `BasiL.cpp`](https://github.com/shangjiaxuan/Crass-source/blob/4aff113b98fc39fb85f64501ab47c580df779a3d/cui/BasiL/BasiL.cpp): the same layout

## Samples

None recorded yet.

## Original software

Not found. The sources of the tools name no game, and the titles on archive.org gave nothing for the name.

## Related formats

- [BasiL BCF](basil-bcf.md): another picture format of the engine

## Technical specification

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `NG3` and 0 |
| 4 | 4 | width, little-endian |
| 8 | 4 | height, little-endian |
| 12 | 768 | palette: 256 colours of blue, green, red |
| 780 | | pixels |

| First byte | Meaning |
|---|---|
| 1 | a byte with the number of a palette colour: one pixel |
| 2 | a byte with the number of a palette colour and a byte with a count: that many pixels |
| other | this byte and the next two are a pixel: blue, green, red |

The bottom row comes first, without padding.

## Open questions and notes

- A plain pixel whose blue value is 1 or 2 can't be written this way.

## Sources

- Date: no source
- [GARbro, `ImageNG3.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Basil/ImageNG3.cs)
- [Crass, `BasiL.cpp`](https://github.com/shangjiaxuan/Crass-source/blob/4aff113b98fc39fb85f64501ab47c580df779a3d/cui/BasiL/BasiL.cpp)
