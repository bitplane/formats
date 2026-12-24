---
id: paganitzu-graphics
name: "Paganitzu graphics"
also_known_as: ["PAGA1.007"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["007", "008"]
mime_types: []
platforms: ["DOS"]
developers: ["Trilobyte"]
first_released: "<=1991"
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

# Paganitzu graphics

Small pictures from Paganitzu (1991), a puzzle game for DOS: the pieces of the rooms, figures, digits and scenes. The endings are only numbers. `PAGA1.007`, for example, has the 16-colour pieces of the first part, and `PAGA1.008` scenes in 4 colours. The game's full screens are [PCX](../p/pcx.md) pictures.

## How to recognise it

The files start with the 7-byte header of a [BSAVE file](../b/bsave-image.md), so the first byte is FD (hex). The next pair of numbers after it is a width and a height.

## Versions and variants

Each set of pictures comes twice, for EGA with 16 colours and for CGA with 4. The header of both is the same, so only the file name tells them apart.

## What opens it

| Program | What it does |
|---|---|
| [Tribute to Paganitzu](https://github.com/jwharm/tribute-to-paganitzu) (a new engine for the first part) | loads the EGA pieces of 16 × 16 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ModdingWiki: Paganitzu Graphics Format](https://moddingwiki.shikadi.net/wiki/Paganitzu_Graphics_Format), by K1n9_Duk3
- Source: Tribute to Paganitzu's [`TileReader.java`](https://github.com/jwharm/tribute-to-paganitzu/blob/b4cb9078a7bd8ad010d8b4706f079c8e8f73e708/src/main/java/io/github/jwharm/tribute/io/TileReader.java)

## Samples

None recorded yet.

## Original software

Paganitzu, published by Apogee Software. RGB Classic Games has a [page about it](https://www.classicdosgames.com/game/Paganitzu.html).

## Related formats

- [BSAVE Image](../b/bsave-image.md): the header comes from there

## Technical specification

Numbers are little-endian. After the 7 bytes of the BSAVE header, pictures follow each other to the end:

| Size | Meaning |
|---|---|
| 2 | width |
| 2 | height |
| 4 × height × ((width + 7) / 8, rounded down) | pixels |
| 6 | not known; perhaps only filling |

**EGA.** Each row has four parts of the same length: blue, green, red and bright. The top bit of a byte is the leftmost pixel. The colours are the standard ones.

**CGA.** The width in the file is twice the real one. A pixel has 2 bits, the top bits on the left, and the rows are not split into parts. The space is as large as for EGA, and only its first half is used.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/List_of_3D_Realms_games>
- [ModdingWiki: Paganitzu Graphics Format](https://moddingwiki.shikadi.net/wiki/Paganitzu_Graphics_Format)
- [`TileReader.java`](https://github.com/jwharm/tribute-to-paganitzu/blob/b4cb9078a7bd8ad010d8b4706f079c8e8f73e708/src/main/java/io/github/jwharm/tribute/io/TileReader.java)
