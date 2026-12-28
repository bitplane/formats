---
id: interspective-animation
name: "Interspective cutscene (Innocent Until Caught, Guilty)"
also_known_as: ["Interspective animation"]
kinds: ["animation", "game graphics, sprite or bitmap font"]
extensions: ["dat"]
mime_types: []
platforms: ["DOS"]
developers: ["Divide By Zero"]
first_released: "<=1993"
date_basis: "sourced limit: the year of the first game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: []
---

# Interspective cutscene (Innocent Until Caught, Guilty)

The cutscenes of the adventure games Innocent Until Caught and Guilty. The files have names such as `IUC_F01.DAT` and `GBG_F01.DAT`.

## How to recognise it

There is no signature. After a size (4), a number (2) and another size (2) come the width 320 and the height 200 (2 each).

## Versions and variants

- None known

## What opens it

| Program | What it does |
|---|---|
| [NihAV Game Tool](https://nihav.org/game_tool.html) (`guilty`) | converts it to AVI |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [`na_game_tool` 0.6.0](https://nihav.org/na_game_tool-0.6.0.tar.bz2): reader in Rust, in the file for the format `guilty`
- PNGCrushCS, [notes on Interspective](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/Formats/Interspective/SPEC.md): description

## Samples

- [Demo of Guilty](https://archive.org/details/GUILTY_zip): `GUILTY.zip` holds `GBG_F00.DAT` and `GBG_F02.DAT`

## Original software

- [Guilty, demo](https://archive.org/details/GUILTY_zip), 1995, for DOS
- [Guilty, demo](https://archive.org/details/Guilty_demo), 1995, for DOS; another copy
- [Guilty](https://archive.org/details/GuiltyUSAEnFrDeEsIt), 1995, for DOS; image of the CD in five languages
- [Innocent Until Caught](https://archive.org/details/001768-InnocentUntilCaught), for DOS; images of the floppy disks
- [Innocent Until Caught](https://archive.org/details/003174-InnocentUntilCaught), for DOS; images of the floppy disks

None of them was opened for this page.

## Related formats

None known.

## Technical specification

Numbers have the low byte first. The file is a row of blocks:

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 4 | size of the pictures, counted from offset 6 |
| 4 | 2 | number of pictures |
| 6 | | pictures |

Each picture has a size (2) without these two bytes, and data. The first picture of a block is a whole one, the others are changes.

**Whole picture:** width (2) and height (2), always 320 and 200, then the pixels packed as in PCX. A byte below 0xC0 is a pixel. From 0xC0 on its lower 6 bits are a count, and the next byte is written that many times. Runs can go over the end of a row. After 64,000 pixels come the byte 0x0C and 256 colours: red, green, blue (1 each).

**Picture with changes:** two bytes a and b, then for the 64,000 pixels:

| Byte | Meaning |
| --- | --- |
| a | a count (1) of pixels that stay. If it is 0, a pixel with the value a |
| b | a count (2) of pixels that stay. If it is 0, a pixel with the value b |
| other | a pixel |

The palette stays until the next whole picture.

## Open questions and notes

- The file has no speed. The tool takes 12 pictures in a second.
- The notes of PNGCrushCS give 0xC0 as the byte before the palette, and leave open whether the size of a block counts its own head. The tool expects 0x0C and counts from offset 6.

## Sources

- Date: <https://en.wikipedia.org/wiki/Innocent_Until_Caught>
- [`na_game_tool` 0.6.0](https://nihav.org/na_game_tool-0.6.0.tar.bz2)
- [notes on Interspective](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/Formats/Interspective/SPEC.md)
