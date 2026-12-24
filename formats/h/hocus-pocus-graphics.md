---
id: hocus-pocus-graphics
name: "Hocus Pocus graphics"
also_known_as: ["Hocus Pocus image", "Hocus Pocus sprites", "IMG"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["img"]
mime_types: []
platforms: ["DOS"]
developers: ["Moonlite Software"]
first_released: "<=1994"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# Hocus Pocus graphics

Pictures and moving figures of Hocus Pocus (1994), a platform game for DOS published by Apogee. Both kinds are inside the game's `HOCUS.DAT`. The backgrounds and the pieces of the levels are [PCX](../p/pcx.md) files instead.

## How to recognise it

There is no signature. In a picture, the first two numbers times each other times 4 give the size of the rest. In the file with the figures, the first 4 bytes are a multiple of 220.

## Versions and variants

| Kind | Layout |
|---|---|
| Picture (`.IMG`) | a header of 4 bytes and the pixels |
| Figures | a block of 220 bytes for each figure, then for each picture a list of codes and the pixels |

## What opens it

| Program | What it does |
|---|---|
| [openpocus](https://github.com/aroldanju/openpocus) (a new engine for the game) | loads pictures and figures |
| [HocusSharp](https://github.com/MainMemory/HocusSharp) (editors for the game's files) | its HocusImgView shows pictures |

Camoto handles only the game's PCX files.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ModdingWiki: Hocus Pocus Image Format](https://moddingwiki.shikadi.net/wiki/Hocus_Pocus_Image_Format) and [Sprite Format](https://moddingwiki.shikadi.net/wiki/Hocus_Pocus_Sprite_Format)
- Source: openpocus' [`image.cpp`](https://github.com/aroldanju/openpocus/blob/2aa566db64c95ad24574da84c32682571d97d20a/src/engine/data/asset/image.cpp) and [`spriteset.cpp`](https://github.com/aroldanju/openpocus/blob/2aa566db64c95ad24574da84c32682571d97d20a/src/engine/data/asset/spriteset.cpp)

## Samples

None recorded yet.

## Original software

Hocus Pocus by Moonlite Software, published by Apogee. The first part was shareware.

## Related formats

- [PCX](../p/pcx.md): the backgrounds and the pieces of the levels

## Technical specification

Numbers are little-endian. Pixels are bytes, and the palette is that of the game's PCX files. `REGIST.IMG` uses the palette of `TITLE.PCX`.

**Picture**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | width divided by 4 |
| 2 | 2 | height |
| 4 | width × height | pixels in four parts: columns 0, 4, 8 and so on of all rows, then columns 1, 5, 9, then 2, 6, 10, then 3, 7, 11 |

openpocus treats colour 0 as clear.

**Figures**

The file starts with the blocks of 220 bytes. The offset in the first one, divided by 220, is their number.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | where the data of this figure starts in the file |
| 4 | 22 | name |
| 26 | 2 | width divided by 4 |
| 28 | 2 | height |
| 30 | 2 | picture for standing |
| 32 | 2 | second picture for standing |
| 34, 36 | 2 each | first and last picture for walking |
| 38 | 2 | picture for jumping |
| 40 | 2 | picture for falling |
| 42, 44 | 2 each | first and last picture for shooting |
| 46 | 2 | width of the shot divided by 4 |
| 48 | 2 | height of the shot |
| 50 | 2 | vertical place of the shot |
| 52 | 2 | picture of the shot |
| 54 | 2 | not known |
| 56 | 2 | where the pixels start, counted from the data of this figure |
| 58 | 2 | size of the pixels |
| 60 | 40 | 20 numbers: where the codes of each picture start, looking right, counted from the data of this figure |
| 100 | 40 | the same, looking left |
| 140 | 40 | 20 numbers: where the pixels of each picture start, looking right. Multiply by 4 and count from the start of the pixels |
| 180 | 40 | the same, looking left |

The codes draw on a screen 320 pixels wide, 4 pixels at a time. The picture is the part of it at the top left with the figure's width and height.

| Code | Meaning |
|---|---|
| 0 | go back to the top left corner. The next byte is the mask for all groups up to the next code 0: bit 0 is the left pixel, and a set bit is a pixel that is drawn |
| 1 | the next 2 bytes give the number of groups to pass over; they run on into the next row of 80 groups |
| 2 | take 4 bytes from the pixels and go on to the next group. Those with a set bit in the mask are drawn |
| 3 | end of the picture |

So a picture is drawn in several passes, one for each mask that it needs. The unused places in the lists of 20 are 0; openpocus stops at the first number that lies behind the codes or the pixels.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/List_of_3D_Realms_games>
- [ModdingWiki: Hocus Pocus Image Format](https://moddingwiki.shikadi.net/wiki/Hocus_Pocus_Image_Format)
- [Sprite Format](https://moddingwiki.shikadi.net/wiki/Hocus_Pocus_Sprite_Format)
- [`image.cpp`](https://github.com/aroldanju/openpocus/blob/2aa566db64c95ad24574da84c32682571d97d20a/src/engine/data/asset/image.cpp)
- [`spriteset.cpp`](https://github.com/aroldanju/openpocus/blob/2aa566db64c95ad24574da84c32682571d97d20a/src/engine/data/asset/spriteset.cpp)
