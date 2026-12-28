---
id: innerloop-loop-texture
name: "Innerloop LOOP texture (Project I.G.I.)"
also_known_as: ["LOOP", "TEX", "SPR", "PIC"]
kinds: ["texture", "game graphics, sprite or bitmap font"]
extensions: ["tex", "spr", "pic"]
mime_types: []
platforms: ["Windows"]
developers: ["Innerloop Studios"]
first_released: "<=2000"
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

# Innerloop LOOP texture (Project I.G.I.)

Textures, sprites and screen pictures from Project I.G.I. and IGI 2: Covert Strike. Big pictures are cut into tiles, and textures for the 3D world carry their mipmaps.

## How to recognise it

`LOOP`, then the version with 4 bytes, the low byte first: 2, 7, 9 or 11. The number 8 isn't a picture: scripts of the same games start with `LOOP` and 8.

## Versions and variants

| Version | Holds |
|---|---|
| 2 | one picture |
| 7 | a picture cut into tiles |
| 9 | a picture cut into tiles, or a set of sprites |
| 11 | one picture with mipmaps |

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_RES_ILFF_TEX_LOOP.java) | shows versions 9 and 11 |
| [010 Editor template by Rotari Artiom](https://github.com/heaven-hm/project-igi-research/blob/8d4ae35dbc48d91ed610f6d3f1ad57cd91566054/Templates/IGI2/IGI2_TEX.bt) | shows the fields in the program 010 Editor |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [project-igi-research, `TEX_FORMAT.md`](https://github.com/heaven-hm/project-igi-research/blob/8d4ae35dbc48d91ed610f6d3f1ad57cd91566054/Research/TEX/TEX_FORMAT.md): all four versions
- [`IGI2_TEX.bt`](https://github.com/heaven-hm/project-igi-research/blob/8d4ae35dbc48d91ed610f6d3f1ad57cd91566054/Templates/IGI2/IGI2_TEX.bt): the versions of the second game
- [Game Extractor, `Viewer_RES_ILFF_TEX_LOOP.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_RES_ILFF_TEX_LOOP.java): versions 9 and 11

## Samples

None recorded yet.

## Original software

- [Project I.G.I.](https://archive.org/details/ProjectIGIImGoingInUSAEnFrDeEsIt), 2000, for Windows; image of the CD in five languages
- [Project I.G.I. 1.0, Japanese edition](https://archive.org/details/project-igi-im-going-in-jp-20010323-win-1.0), 23 March 2001, for Windows; the item also has the demo
- [I.G.I.-2: Covert Strike, Swedish edition](https://archive.org/details/i.g.i-2-covert-strike-sweden), for Windows; two discs
- [I.G.I.-2: Covert Strike, disc 1](https://archive.org/details/igi2_covert_strike_disc-1), 2003, for Windows

None of them was opened for this page.

## Related formats

None known.

## Technical specification

All numbers have the low byte first. Rows go from top to bottom.

**Colour modes**

| Mode | Pixel |
|---|---|
| 2 | 16 bits: blue in bits 0 to 4, green in bits 5 to 9, red in bits 10 to 14. Bit 15 is alpha in Game Extractor and unused in the document |
| 3 | 4 bytes: blue, green, red, alpha. The document also allows 3 bytes, when the length of a row divided by the width gives 3 |
| 67 | 4 bytes: blue, green, red, alpha |

**Version 2.** The header has 24 bytes and the pixels follow.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `LOOP` |
| 4 | 4 | version |
| 8 | 4 | colour mode. The template doesn't name it |
| 12 | 4 | not known |
| 16 | 2 | length of a row in bytes |
| 18 | 2 | width |
| 20 | 2 | height |
| 22 | 2 | bytes for a pixel |

**Version 11.** The header has 32 bytes. The mipmaps follow the full picture, up to ten levels, each with half the width and height of the one before.

| Offset | Size | Meaning |
|---|---|---|
| 8 | 4 | colour mode |
| 12 | 10 | not known |
| 22 | 2 | width |
| 24 | 2 | height |
| 26 | 2 | width again |
| 28 | 2 | height again |
| 30 | 2 | bytes for a pixel, 2 or 4 |

**Versions 7 and 9.** The header has 52 bytes.

| Offset | Size | Meaning |
|---|---|---|
| 8 | 20 | not known |
| 28 | 4 | offset of the last part of the file |
| 32 | 4 | number of tiles |
| 36 | 4 | not known |
| 40 | 4 | width of a tile |
| 44 | 4 | height of a tile |
| 48 | 4 | colour mode |

An entry for each tile follows. Offsets count from the start of the file. In version 7 all tiles use the colour mode of the header.

| Field | Version 7 (40 bytes) | Version 9 (32 bytes) |
|---|---|---|
| offset of the pixels | 0, 4 bytes | 0, 4 bytes |
| colour mode | | 4, 4 bytes |
| length of a row in bytes | 4, 4 bytes | 8, 2 bytes |
| width | 8, 2 bytes | 10, 2 bytes |
| height | 12, 2 bytes | 12, 2 bytes |
| not known | 10, 2 bytes, and 14, 26 bytes | 14, 18 bytes |

The last part of the file starts with `LOOP`, the version 6 and four numbers of 2 bytes. Then come the number of tiles across and down, 4 bytes each, and 16 bytes for each tile. The tiles are put together row by row.

## Open questions and notes

- Game Extractor takes the pictures of version 9 as the frames of an animation. The document takes them as tiles of one picture. Both may be right for different files.
- The document gives the header of version 2 as 20 bytes in a heading, but its fields add up to 24.

## Sources

- Date: [Wikipedia, Project I.G.I.](https://en.wikipedia.org/wiki/Project_I.G.I.): the game came out in December 2000. The format is at least as old
- [project-igi-research, `TEX_FORMAT.md`](https://github.com/heaven-hm/project-igi-research/blob/8d4ae35dbc48d91ed610f6d3f1ad57cd91566054/Research/TEX/TEX_FORMAT.md)
- [`IGI2_TEX.bt`](https://github.com/heaven-hm/project-igi-research/blob/8d4ae35dbc48d91ed610f6d3f1ad57cd91566054/Templates/IGI2/IGI2_TEX.bt)
- [Game Extractor, `Viewer_RES_ILFF_TEX_LOOP.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_RES_ILFF_TEX_LOOP.java)
