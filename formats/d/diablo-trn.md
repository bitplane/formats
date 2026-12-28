---
id: diablo-trn
name: "Diablo TRN"
also_known_as: ["colour translation table"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["trn"]
mime_types: []
platforms: ["DOS", "Windows", "Classic Mac OS"]
developers: ["Blizzard North"]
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
needs: ["date", "samples"]
---

# Diablo TRN

Small tables that give the sprites of Diablo other colours, for example for stronger kinds of the same monster. A sprite doesn't need a second palette this way.

## How to recognise it

There is no signature. The file has 256 bytes.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [DevilutionX](https://github.com/diasurgical/devilutionX) | new engine for the game |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [d1-file-formats, TRN](https://github.com/savagesteel/d1-file-formats/blob/e559ddea32cd8a887ccbf0b9cfda5494ce443604/PC-Mac/TRN.md): the layout

## Samples

None recorded yet.

## Original software

- [Diablo](https://archive.org/details/Diablo_Windows_95_CD-ROM_Blizzard_Entertainment_1996), the CD-ROM of December 1996, for Windows
- [Diablo, pre-release demo](https://archive.org/details/diablo-pre-release-demo), August 1996, for Windows
- [Diablo, demo](https://archive.org/details/Diablo_1020), 1996, for Windows
- [Diablo](https://archive.org/details/Blizzard_Diablo_Win95NT_Mac_2000_Eng), an edition of 2000, for Windows and Classic Mac OS

The files of the game stand inside its archive `DIABDAT.MPQ`.

## Related formats

- [Diablo CEL graphics](../d/diablo-cel.md) and [Diablo CL2 graphics](../d/diablo-cl2.md): the sprites

## Technical specification

256 bytes, one for each number of the palette. The byte at place n is the palette number to draw instead of n. A file with 0, 1, 2 and so on up to 255 changes nothing.

## Open questions and notes

- This rests on one document. The engine's source wasn't compared.

## Sources

- Date: <https://en.wikipedia.org/wiki/Diablo_(video_game)>
- [d1-file-formats, TRN](https://github.com/savagesteel/d1-file-formats/blob/e559ddea32cd8a887ccbf0b9cfda5494ce443604/PC-Mac/TRN.md)
