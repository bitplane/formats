---
id: x-com-bdy
name: "X-COM BDY picture"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["bdy"]
mime_types: []
platforms: ["DOS", "Windows"]
developers: ["MicroProse"]
first_released: "<=1995"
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

# X-COM BDY picture

Packed screen pictures of the strategy game X-COM: Terror from the Deep. They take the place of many [SPK pictures](../x/x-com-spk.md) of the game before it.

## How to recognise it

There is no signature. Only the ending and the size after unpacking, 320 × 200 pixels, tell it.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| OpenXcom | a new engine for the game (C++); reads them with the player's own game files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [OpenXcom, `Surface.cpp`](https://github.com/OpenXcom/OpenXcom/blob/4a4bae5fa2e5a09282928e84943fc84b093e34ff/src/Engine/Surface.cpp): `loadBdy`, the unpacker
- [OpenXcom, `Mod.cpp`](https://github.com/OpenXcom/OpenXcom/blob/4a4bae5fa2e5a09282928e84943fc84b093e34ff/src/Mod/Mod.cpp): which files it is used for
- [XCOM-Save-Reader, "VANILLA_BINARY_FORMATS.md"](https://github.com/dealien/XCOM-Save-Reader/blob/8b9ddd3e28043f19082ee4be9f3182ff78796aeb/docs/VANILLA_BINARY_FORMATS.md): short descriptions of all the picture and palette files, taken from UFOpaedia
- [UFOpaedia, "Image Formats"](https://www.ufopaedia.org/index.php/Image_Formats): a description (not checked: the site refuses automated readers)

## Samples

From the demo of Terror from the Deep:

- [`UFOGRAPH/MAN_0F0.BDY`](https://archive.org/download/XCOMTerrorfromtheDeep_1020/TFTD.ZIP/UFOGRAPH%2FMAN_0F0.BDY) (4,564 bytes)
- [`UFOGRAPH/MAN_0F1.BDY`](https://archive.org/download/XCOMTerrorfromtheDeep_1020/TFTD.ZIP/UFOGRAPH%2FMAN_0F1.BDY) (4,681 bytes)
- [`UFOGRAPH/ICONS.BDY`](https://archive.org/download/XCOMTerrorfromtheDeep_1020/TFTD.ZIP/UFOGRAPH%2FICONS.BDY) (10,635 bytes)

## Original software

- [X-COM: Terror from the Deep, demo](https://archive.org/details/XCOMTerrorfromtheDeep_1020), MicroProse, 1995, DOS
- [X-COM: Terror from the Deep](https://archive.org/details/000430-XComTerrorFromTheDeep), DOS

## Related formats

- [X-COM SPK picture](../x/x-com-spk.md), [X-COM SCR and DAT picture](../x/x-com-scr.md) and [PCK sprites (UFO: Enemy Unknown)](../x/x-com-pck.md): the other pictures of the two games
- [PCX](../p/pcx.md): another format with runs for each row

## Technical specification

One byte per pixel, a colour number, row by row from the top left. The data is a list of runs, each with a code byte:

| Code | What follows | Meaning |
|---:|---|---|
| 0 to 128 | code + 1 bytes | that many pixels as they are |
| 129 to 255 | 1 byte | 257 − code pixels of that colour (2 to 128) |

**End of a row.** A run never goes on in the next row. If it is longer than what is left of the row, the rest of its pixels are thrown away, though their bytes are still read.

OpenXcom reads to the end of the file.

## Open questions and notes

- This is the same scheme as PackBits, except for code 128: there it means nothing, here it stands for 129 pixels as they are.
- All other readers that a search of public code found are copies of OpenXcom.

## Sources

- [Wikipedia, "X-COM: Terror from the Deep"](https://en.wikipedia.org/wiki/X-COM:_Terror_from_the_Deep): maker and date
- [OpenXcom, `Surface.cpp`](https://github.com/OpenXcom/OpenXcom/blob/4a4bae5fa2e5a09282928e84943fc84b093e34ff/src/Engine/Surface.cpp)
- [OpenXcom, `Mod.cpp`](https://github.com/OpenXcom/OpenXcom/blob/4a4bae5fa2e5a09282928e84943fc84b093e34ff/src/Mod/Mod.cpp)
- [XCOM-Save-Reader, "VANILLA_BINARY_FORMATS.md"](https://github.com/dealien/XCOM-Save-Reader/blob/8b9ddd3e28043f19082ee4be9f3182ff78796aeb/docs/VANILLA_BINARY_FORMATS.md)
- [UFOpaedia, "Image Formats"](https://www.ufopaedia.org/index.php/Image_Formats)
