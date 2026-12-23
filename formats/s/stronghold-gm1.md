---
id: stronghold-gm1
name: "Stronghold GM1"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["gm1"]
mime_types: []
platforms: ["Windows"]
developers: []
first_released: "2001"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# Stronghold GM1

A set of pictures from the games Stronghold (2001) and Stronghold Crusader. One file holds many pictures, such as the frames of a figure or the tiles of a building.

## How to recognise it

No signature was found. The kind of picture, a number from 1 to 7, is at 20.

## Versions and variants

The header gives the kind of picture:

| Kind | What it holds |
|---|---|
| 1 | parts of the screen and some buildings |
| 2 | moving figures, with a palette |
| 3 | buildings made of tiles |
| 4 | letters |
| 5, 7 | pictures that are not packed |
| 6 | pictures of the same size |

## What opens it

| Program | What it does |
|---|---|
| Gm1KonverterCrossPlatform | reads and writes all seven kinds |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Gm1KonverterCrossPlatform: `Gm1File.cs`](https://github.com/PodeCaradox/Gm1KonverterCrossPlatform/blob/8402c8ddd232739052ef1de059a031a7b59fdc90/Gm1KonverterCrossPlatform.Core/Files/Gm1File.cs): the parts of the file
- [`TgxCodec.cs`](https://github.com/PodeCaradox/Gm1KonverterCrossPlatform/blob/8402c8ddd232739052ef1de059a031a7b59fdc90/Gm1KonverterCrossPlatform.Core/Codecs/TgxCodec.cs): how the pixels are packed
- [`Gm1DataType.cs`](https://github.com/PodeCaradox/Gm1KonverterCrossPlatform/blob/8402c8ddd232739052ef1de059a031a7b59fdc90/Gm1KonverterCrossPlatform.Core/Files/Gm1DataType.cs): the kinds of picture

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [TGX](../t/tgx-graphics.md): single pictures from the same games. It packs pixels in the same way.

## Technical specification

Low byte first. The header has 88 bytes, with the number of pictures at 12. Next come 5120 bytes of palettes, the place of each picture, the size of each picture, and a header of 16 bytes for each picture. The pictures follow.

A packed picture is a list of short commands. The top three bits of a command byte say what to do: copy pixels, skip see-through pixels, repeat a pixel, or start a new line. The other five bits give the number of pixels, minus one. A pixel has 16 bits, five for each colour and one for transparency. In kind 2 it is one byte that points into a palette.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Stronghold_(2001_video_game)>
- <https://github.com/PodeCaradox/Gm1KonverterCrossPlatform>
- [Gm1KonverterCrossPlatform: `Gm1File.cs`](https://github.com/PodeCaradox/Gm1KonverterCrossPlatform/blob/8402c8ddd232739052ef1de059a031a7b59fdc90/Gm1KonverterCrossPlatform.Core/Files/Gm1File.cs)
