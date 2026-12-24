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

Low byte first. The header has 88 bytes, 22 numbers of 4 bytes, with the number of pictures at 12, the kind at 20 and the size of all picture data at 80. Next come 5120 bytes of palettes (10 of 256 colours, 2 bytes each), the places of all pictures (4 bytes each), the sizes of all pictures (4 each), and a header of 16 bytes for each picture. The pictures follow, and the places count from the start of the first one.

The header of a picture has the width and height (2 bytes each), its position (2 + 2), the number of the part and the number of parts in a building (1 each), how far the picture above a tile is moved down (2), then one byte each for the side, a shift to the right, the width of the part and a flag for the colours.

A packed picture is a list of short commands. The top three bits of a command byte say what to do: 0 copy pixels, 1 skip see-through pixels, 2 repeat a pixel, 4 start a new line. The other five bits give the number of pixels, minus one. A pixel has 16 bits: the top one for transparency, then five each for red, green and blue. In kind 2 it is one byte that points into a palette.

In kind 3 each part begins with a tile of 512 bytes, 256 plain pixels in the shape of a diamond: 16 rows with 2, 6, 10, 14, 18, 22, 26, 30, 30, 26, 22, 18, 14, 10, 6 and 2 pixels, each in the middle of 30. A packed picture for the space above the tile can follow.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Stronghold_(2001_video_game)>
- <https://github.com/PodeCaradox/Gm1KonverterCrossPlatform>
- [Gm1KonverterCrossPlatform: `Gm1File.cs`](https://github.com/PodeCaradox/Gm1KonverterCrossPlatform/blob/8402c8ddd232739052ef1de059a031a7b59fdc90/Gm1KonverterCrossPlatform.Core/Files/Gm1File.cs)
