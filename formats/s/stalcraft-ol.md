---
id: stalcraft-ol
name: "STALCRAFT texture (OL)"
also_known_as: []
kinds: ["texture"]
extensions: ["ol"]
mime_types: []
platforms: ["Windows"]
developers: ["EXBO"]
first_released: "<=2023"
date_basis: "sourced limit: the tool that reads it was put online in September 2023"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "specification"]
---

# STALCRAFT texture (OL)

A texture of the online game STALCRAFT, now also called STALZONE. It holds one picture or the six sides of a cube, each with its smaller copies, packed with LZ4.

## How to recognise it

The first four bytes are `0A 95 23 FD`.

## Versions and variants

The byte at 32 says which kind it is: 0 is one picture, 1 a cube.

The game has other files with pictures. [`.mic`](../s/stalcraft-mic.md) is a [PNG](../p/png.md) whose first three letters are replaced by `MIC`.

## What opens it

| Program | What it does |
|---|---|
| [sc-file](https://github.com/onejeuu/sc-file) | turns the textures into DDS files |
| [stalzone-info](https://github.com/Gor7yo/stalzone-info) | turns single pictures into PNG files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- sc-file: [reader](https://github.com/onejeuu/sc-file/blob/e7695acfd60e5fcbb9bfc6b576b047be30b7f036/scfile/formats/ol/decoder.py), [name of the kind of pixels](https://github.com/onejeuu/sc-file/blob/e7695acfd60e5fcbb9bfc6b576b047be30b7f036/scfile/io/ol.py), [list of the kinds](https://github.com/onejeuu/sc-file/blob/e7695acfd60e5fcbb9bfc6b576b047be30b7f036/scfile/formats/ol/formats.py), [template](https://github.com/onejeuu/sc-file/blob/e7695acfd60e5fcbb9bfc6b576b047be30b7f036/templates/OL.bt) and [notes on all files of the game](https://github.com/onejeuu/sc-file/blob/e7695acfd60e5fcbb9bfc6b576b047be30b7f036/docs/dev/en/Game%20Formats.md)
- stalzone-info: [reader for the map of the game](https://github.com/Gor7yo/stalzone-info/blob/8428a412069a45365c8c917fc4a201e235c832b6/scripts/map/ol.mjs)

## Samples

None recorded yet.

## Original software

- [STALZONE](https://store.steampowered.com/app/1818450/) (EXBO, 2022, Windows, free to play), on Steam: the game that was called STALCRAFT

It was not opened for this page.

## Related formats

- [DirectDraw Surface](../d/directdraw-surface.md)

## Technical specification

Numbers have the high byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `0A 95 23 FD` |
| 4 | 4 | width |
| 8 | 4 | height |
| 12 | 4 | number of sizes, n: the picture and its smaller copies |
| 16 | 16 | name of the kind of pixels, disguised |
| 32 | 1 | 0: one picture, 1: cube |
| 33 | 4 × n | size of each picture after unpacking |
| | 4 × n | size of each picture in the file |
| | 2 | length of the text that follows |
| | | text: a check number of the texture's path |
| | | the packed pictures |

In a cube both lists have 6 × n numbers: the six sides of the largest size, then the six of the next, and so on. The pictures have the same order.

**Name.** A fixed byte fills up the name to 16 letters. The others are changed by an exclusive or with a second fixed byte. Both are in the [source](https://github.com/onejeuu/sc-file/blob/e7695acfd60e5fcbb9bfc6b576b047be30b7f036/scfile/io/ol.py). The names that come out are `DXT1`, `DXT3`, `DXT5`, `BC7`, `RGBA8`, `BGRA8`, `RGBA32F`, `DXN_X` and `DXN_XY`. DXN_X and DXN_XY are blocks with one and two channels.

**Pictures.** Each is one LZ4 block by itself, without a frame around it. There is nothing between them, and the last ends with the file.

## Open questions and notes

- stalzone-info doesn't decode the name. It takes DXT5 when the first unpacked picture has as many bytes as pixels, and DXT1 otherwise. It also checks that the sizes add up to the length of the file.

## Sources

- Date: <https://github.com/onejeuu/sc-file>
- [reader](https://github.com/onejeuu/sc-file/blob/e7695acfd60e5fcbb9bfc6b576b047be30b7f036/scfile/formats/ol/decoder.py)
- [name of the kind of pixels](https://github.com/onejeuu/sc-file/blob/e7695acfd60e5fcbb9bfc6b576b047be30b7f036/scfile/io/ol.py)
- [list of the kinds](https://github.com/onejeuu/sc-file/blob/e7695acfd60e5fcbb9bfc6b576b047be30b7f036/scfile/formats/ol/formats.py)
- [template](https://github.com/onejeuu/sc-file/blob/e7695acfd60e5fcbb9bfc6b576b047be30b7f036/templates/OL.bt)
- [notes on all files of the game](https://github.com/onejeuu/sc-file/blob/e7695acfd60e5fcbb9bfc6b576b047be30b7f036/docs/dev/en/Game%20Formats.md)
- [reader for the map of the game](https://github.com/Gor7yo/stalzone-info/blob/8428a412069a45365c8c917fc4a201e235c832b6/scripts/map/ol.mjs)
- [STALZONE on Steam](https://store.steampowered.com/app/1818450/): maker
