---
id: heroes-2-til
name: "Heroes of Might and Magic II TIL"
also_known_as: ["TIL"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["til"]
mime_types: []
platforms: ["MS-DOS", "Windows"]
developers: ["New World Computing"]
first_released: "<=1996"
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

# Heroes of Might and Magic II TIL

Ground pieces of the strategy game Heroes of Might and Magic II. The file is a short header and a list of pictures of the same size, one byte per pixel and not packed. It lies in the game's `.agg` archives.

## How to recognise it

There is no signature. The file has exactly 6 + number × width × height bytes, with the three numbers from its first 6 bytes.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| fheroes2 | the rebuilt game engine (C++); its tool `til2img` saves the pictures as PNG or BMP files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [fheroes2, `til2img.cpp`](https://github.com/ihhub/fheroes2/blob/89bd46b86b7f9f42447938fe8bbc6bcef5de831b/src/tools/til2img.cpp): the reader

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Heroes of Might and Magic II ICN](../h/heroes-2-icn.md): the sprites of the same game

## Technical specification

Numbers are little-endian.

| Offset | Size | Meaning |
|---:|---:|---|
| 0 | 2 | number of pictures |
| 2 | 2 | width |
| 4 | 2 | height |
| 6 | … | the pictures one after another, one byte per pixel, row by row from the top left |

The bytes are colour numbers. The palette is another file of the archive, 256 × 3 bytes.

## Open questions and notes

- The same archives have a third picture kind, the [black and white cursors](../h/heroes-2-bmp.md) with the ending `.bmp`.

## Sources

- [Wikipedia, "Heroes of Might and Magic II"](https://en.wikipedia.org/wiki/Heroes_of_Might_and_Magic_II): maker and release date
- [fheroes2, `til2img.cpp`](https://github.com/ihhub/fheroes2/blob/89bd46b86b7f9f42447938fe8bbc6bcef5de831b/src/tools/til2img.cpp)
