---
id: x-com-scr
name: "X-COM SCR and DAT picture"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["scr", "dat"]
mime_types: []
platforms: ["DOS", "Windows"]
developers: ["Mythos Games", "MicroProse"]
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
needs: ["date", "documentation"]
---

# X-COM SCR and DAT picture

Unpacked pictures of the strategy games UFO: Enemy Unknown (X-COM: UFO Defense) and X-COM: Terror from the Deep: backgrounds that fill the screen, and small sets of icons.

## How to recognise it

There is no signature and no header. A `.scr` background has 64,000 bytes, one for each of 320 × 200 pixels. For a `.dat` file only the file name tells the size and even that it is a picture, because the games also use the ending for palettes, maps and other data.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| OpenXcom | a new engine for both games (C++); reads them with the player's own game files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [OpenXcom, `Surface.cpp`](https://github.com/OpenXcom/OpenXcom/blob/4a4bae5fa2e5a09282928e84943fc84b093e34ff/src/Engine/Surface.cpp): `loadScr`, for one picture
- [OpenXcom, `SurfaceSet.cpp`](https://github.com/OpenXcom/OpenXcom/blob/4a4bae5fa2e5a09282928e84943fc84b093e34ff/src/Engine/SurfaceSet.cpp): `loadDat`, for a file with several pictures
- [OpenXcom, `Mod.cpp`](https://github.com/OpenXcom/OpenXcom/blob/4a4bae5fa2e5a09282928e84943fc84b093e34ff/src/Mod/Mod.cpp): the size for each file name
- [OpenXcom, `Palette.cpp`](https://github.com/OpenXcom/OpenXcom/blob/4a4bae5fa2e5a09282928e84943fc84b093e34ff/src/Engine/Palette.cpp): the palettes
- [XCOM-Save-Reader, "VANILLA_BINARY_FORMATS.md"](https://github.com/dealien/XCOM-Save-Reader/blob/8b9ddd3e28043f19082ee4be9f3182ff78796aeb/docs/VANILLA_BINARY_FORMATS.md): short descriptions of all the picture and palette files, taken from UFOpaedia
- [UFOpaedia, "Image Formats"](https://www.ufopaedia.org/index.php/Image_Formats): named by OpenXcom as its source (not checked: the site refuses automated readers)

## Samples

From the demos, folder `UFOGRAPH`:

- [`TAC00.SCR`](https://archive.org/download/XCOMUFODefense_1020/UFO.ZIP/UFOGRAPH%2FTAC00.SCR) (64,000 bytes), UFO Defense
- [`SPICONS.DAT`](https://archive.org/download/XCOMUFODefense_1020/XCOMDEMO.ZIP/UFOGRAPH%2FSPICONS.DAT) (1,536 bytes), UFO Defense, second demo on the same page
- [`TAC00.SCR`](https://archive.org/download/XCOMTerrorfromtheDeep_1020/TFTD.ZIP/UFOGRAPH%2FTAC00.SCR) (64,000 bytes), Terror from the Deep

## Original software

- [X-COM: UFO Defense, demo](https://archive.org/details/XCOMUFODefense_1020), MicroProse, 1994, DOS
- [X-COM: Terror from the Deep, demo](https://archive.org/details/XCOMTerrorfromtheDeep_1020), MicroProse, 1995, DOS
- [X-COM: UFO Defense](https://archive.org/details/000754-XComUfoDefense), 1994, DOS, images of the three floppy disks

## Related formats

- [X-COM SPK picture](../x/x-com-spk.md) and [X-COM BDY picture](../x/x-com-bdy.md): the packed pictures of the same games
- [PCK sprites (UFO: Enemy Unknown)](../x/x-com-pck.md): the sprites

## Technical specification

The file is one byte per pixel, a colour number, row by row from the top left. Nothing is packed.

Sizes in OpenXcom, in pixels:

| File | Width × height | Pictures |
|---|---|---|
| `.scr` in the folder `GEOGRAPH`, and `UFOGRAPH/TAC00.SCR` | 320 × 200 | 1 |
| `GEODATA/INTERWIN.DAT` | 160 × 600 | 1 |
| `GEOGRAPH/TEXTURE.DAT` | 32 × 32 | several |
| `GEODATA/SCANG.DAT` | 4 × 4 | several |
| `UFOGRAPH/SPICONS.DAT` | 32 × 24 | several |
| `UFOGRAPH/MEDIBITS.DAT` | 52 × 58 | several |
| `UFOGRAPH/DETBLOB.DAT` | 16 × 16 | several |

Pictures in one file follow each other without a gap; the file size divided by the size of a picture gives their number.

**Palettes.** They are in `PALETTES.DAT` and `BACKPALS.DAT`: red, green, blue, a byte each, from 0 to 63. In `PALETTES.DAT` each palette has 256 colours and is followed by 6 unused bytes; colour 0 is see-through. `BACKPALS.DAT` has eight sets of 16 colours, which take the place of colours 224 to 239. Which palette belongs to a picture is known only to the game.

## Open questions and notes

- `TAC01.SCR` has the same ending but is [packed as an SPK file](../x/x-com-spk.md).
- All other readers that a search of public code found are copies of OpenXcom.

## Sources

- [Wikipedia, "UFO: Enemy Unknown"](https://en.wikipedia.org/wiki/UFO:_Enemy_Unknown): makers and dates
- [Wikipedia, "X-COM: Terror from the Deep"](https://en.wikipedia.org/wiki/X-COM:_Terror_from_the_Deep)
- [OpenXcom, `Surface.cpp`](https://github.com/OpenXcom/OpenXcom/blob/4a4bae5fa2e5a09282928e84943fc84b093e34ff/src/Engine/Surface.cpp)
- [OpenXcom, `SurfaceSet.cpp`](https://github.com/OpenXcom/OpenXcom/blob/4a4bae5fa2e5a09282928e84943fc84b093e34ff/src/Engine/SurfaceSet.cpp)
- [OpenXcom, `Mod.cpp`](https://github.com/OpenXcom/OpenXcom/blob/4a4bae5fa2e5a09282928e84943fc84b093e34ff/src/Mod/Mod.cpp)
- [OpenXcom, `Palette.cpp`](https://github.com/OpenXcom/OpenXcom/blob/4a4bae5fa2e5a09282928e84943fc84b093e34ff/src/Engine/Palette.cpp)
- [XCOM-Save-Reader, "VANILLA_BINARY_FORMATS.md"](https://github.com/dealien/XCOM-Save-Reader/blob/8b9ddd3e28043f19082ee4be9f3182ff78796aeb/docs/VANILLA_BINARY_FORMATS.md)
- [UFOpaedia, "Image Formats"](https://www.ufopaedia.org/index.php/Image_Formats)
