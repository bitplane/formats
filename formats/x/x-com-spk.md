---
id: x-com-spk
name: "X-COM SPK picture"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["spk", "pck", "scr"]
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

# X-COM SPK picture

Packed screen pictures of the strategy games UFO: Enemy Unknown (X-COM: UFO Defense) and X-COM: Terror from the Deep, such as the figures in the inventory and the frames around the panels.

## How to recognise it

There is no signature. The file is a row of 16-bit codes, so it begins with FF FF or FE FF. Some files have the ending `.pck` or `.scr` of another format: `TAC01.SCR`, `DETBORD.PCK`, `DETBORD2.PCK`, `ICONS.PCK`, `MEDIBORD.PCK`, `SCANBORD.PCK` and `UNIBORD.PCK`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| OpenXcom | a new engine for both games (C++); reads them with the player's own game files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [OpenXcom, `Surface.cpp`](https://github.com/OpenXcom/OpenXcom/blob/4a4bae5fa2e5a09282928e84943fc84b093e34ff/src/Engine/Surface.cpp): `loadSpk`, the unpacker
- [OpenXcom, `Mod.cpp`](https://github.com/OpenXcom/OpenXcom/blob/4a4bae5fa2e5a09282928e84943fc84b093e34ff/src/Mod/Mod.cpp): which files it is used for
- [XCOM-Save-Reader, "VANILLA_BINARY_FORMATS.md"](https://github.com/dealien/XCOM-Save-Reader/blob/8b9ddd3e28043f19082ee4be9f3182ff78796aeb/docs/VANILLA_BINARY_FORMATS.md): short descriptions of all the picture and palette files, taken from UFOpaedia
- [UFOpaedia, "Image Formats"](https://www.ufopaedia.org/index.php/Image_Formats): a description (not checked: the site refuses automated readers)

## Samples

From the two demos of UFO Defense, folder `UFOGRAPH`:

- [`MANIP_0.SPK`](https://archive.org/download/XCOMUFODefense_1020/UFO.ZIP/UFOGRAPH%2FMANIP_0.SPK) (4,476 bytes)
- [`MANIP_2.SPK`](https://archive.org/download/XCOMUFODefense_1020/UFO.ZIP/UFOGRAPH%2FMANIP_2.SPK) (5,436 bytes)
- [`MAN_1F0.SPK`](https://archive.org/download/XCOMUFODefense_1020/XCOMDEMO.ZIP/UFOGRAPH%2FMAN_1F0.SPK) (4,344 bytes)
- [`MAN_1F1.SPK`](https://archive.org/download/XCOMUFODefense_1020/XCOMDEMO.ZIP/UFOGRAPH%2FMAN_1F1.SPK) (4,376 bytes)

## Original software

- [X-COM: UFO Defense, demo](https://archive.org/details/XCOMUFODefense_1020), MicroProse, 1994, DOS
- [X-COM: Terror from the Deep, demo](https://archive.org/details/XCOMTerrorfromtheDeep_1020), MicroProse, 1995, DOS
- [X-COM: UFO Defense](https://archive.org/details/000754-XComUfoDefense), 1994, DOS, images of the three floppy disks

## Related formats

- [X-COM SCR and DAT picture](../x/x-com-scr.md): the unpacked pictures, with the palettes
- [X-COM BDY picture](../x/x-com-bdy.md): the other packing, of the second game
- [PCK sprites (UFO: Enemy Unknown)](../x/x-com-pck.md): the sprites, which share the ending `.pck` but are packed in another way

## Technical specification

The picture has 320 × 200 pixels, one byte each, row by row from the top left. Rows run on: a run can go past the end of a row.

Numbers are 16-bit, little-endian. The data is a list of codes:

| Code | What follows | Meaning |
|---|---|---|
| 0xFFFF | a number n | 2 × n pixels of colour 0 |
| 0xFFFE | a number n, then 2 × n bytes | 2 × n pixels as they are |
| 0xFFFD | nothing | end of the picture |

So the numbers count pairs of pixels. OpenXcom doesn't look for the end code: it reads to the end of the file and passes over any code but the first two.

## Open questions and notes

- Colour 0 is see-through in the game.
- All other readers that a search of public code found are copies of OpenXcom.

## Sources

- [Wikipedia, "UFO: Enemy Unknown"](https://en.wikipedia.org/wiki/UFO:_Enemy_Unknown): makers and dates
- [OpenXcom, `Surface.cpp`](https://github.com/OpenXcom/OpenXcom/blob/4a4bae5fa2e5a09282928e84943fc84b093e34ff/src/Engine/Surface.cpp)
- [OpenXcom, `Mod.cpp`](https://github.com/OpenXcom/OpenXcom/blob/4a4bae5fa2e5a09282928e84943fc84b093e34ff/src/Mod/Mod.cpp)
- [XCOM-Save-Reader, "VANILLA_BINARY_FORMATS.md"](https://github.com/dealien/XCOM-Save-Reader/blob/8b9ddd3e28043f19082ee4be9f3182ff78796aeb/docs/VANILLA_BINARY_FORMATS.md)
- [UFOpaedia, "Image Formats"](https://www.ufopaedia.org/index.php/Image_Formats)
