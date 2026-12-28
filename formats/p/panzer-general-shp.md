---
id: panzer-general-shp
name: "VFX pictures (SHP and SPR)"
also_known_as: ["Panzer General SHP", "SSI SHP", "Steel Panthers SHP", "StarLancer SPR", "WinVFX sprites"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["shp", "spr"]
mime_types: []
platforms: ["DOS", "Windows"]
developers: ["Strategic Simulations, Inc."]
first_released: "<=1994"
date_basis: "sourced limit: the year of Panzer General"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "specification"]
---

# VFX pictures (SHP and SPR)

Small pictures for games, with a palette of 256 colours. SSI used them in Panzer General and other war games for units, flags, map tiles and numbers. StarLancer has a newer version for its menus and displays, which is drawn by a library called WinVFX. Clear parts are left out by run lengths.

## How to recognise it

The file starts with `1.10` or `1.40`. The next 4 bytes are the number of pictures.

## Versions and variants

| Version | Games | Ending | Palettes |
|---|---|---|---|
| `1.10` | Panzer General, Steel Panthers 2 and 3 | `.shp` | each picture has the place of its own |
| `1.40` | StarLancer; Privateer 2 | `.spr`; `.shp` | parts of their own between the pictures, or none |

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | shows the pictures of Panzer General and of Steel Panthers 2 and 3 |
| [LGeneral](https://github.com/AndO3131/lgeneral) | an open game in the style of Panzer General; its converter reads the original's units, flags and map tiles |
| [FPGE](https://github.com/wino45/FPGE) | an editor for the maps and units of the game |
| [OpenReliant](https://github.com/OpenReliant/openreliant) | a new engine for StarLancer; its tool `sltool` saves the pictures of version 1.40 as PNG |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Game Extractor: [`Viewer_SHP_110_SHPTEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_SHP_110_SHPTEX.java) and [`Plugin_SHP_110`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_SHP_110.java)
- LGeneral: [`shp.c`](https://github.com/AndO3131/lgeneral/blob/44531356d159cc34d75024549d61afcdbe703654/lgeneral/lgc-pg/shp.c)
- FPGE: [`load.c`](https://github.com/wino45/FPGE/blob/e4a763434b79d1f110026f8e7080e402bf189d22/src/load.c)
- OpenReliant: [`spr.md`](https://github.com/OpenReliant/openreliant/blob/640467c615bc164965a5e6fb4a9c5b41e1c89bba/docs/formats/spr.md), version 1.40 (the repository has files with instructions for AI tools)

## Samples

- [Panzer General, demo](https://archive.org/details/PANZER_201903): files such as `DAT/A_001_1.SHP` in `PANZER.ZIP`
- [Steel Panthers II, demo](https://archive.org/details/STEEL2): files such as `SHP/ACTMENU.SHP` in `SP2DEMO.ZIP`

## Original software

- [Panzer General, demo](https://archive.org/details/PANZER_201903) (SSI, 1994, DOS)
- [Panzer General 1.2](https://archive.org/details/Panzer_General_-_Game_for_MS-DOS_MindscapeEng) (DOS): disc image
- [Panzer General](https://archive.org/details/002664-PanzerGeneral) (1994, DOS): floppy disks
- [Steel Panthers II, demo](https://archive.org/details/STEEL2) (SSI, DOS)
- [Privateer 2: The Darkening](https://archive.org/details/Privateer2TheDarkeningEurope) (Origin, 1996), European
- [Privateer 2, demo](https://archive.org/details/P2DEMO_201407)
- [Starlancer](https://archive.org/details/StarLancerUSA) (2000, Windows), American
- [Starlancer, demo](https://archive.org/details/sldemo) (2000, Windows)

## Related formats

- [WinVFX font](../w/winvfx-fnt.md): the fonts for the same library

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `1.10` |
| 4 | 4 | number of pictures |
| 8 | 8 each | place of the picture (4 bytes) and place of its palette (4) |

**Picture:**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | height, less 1 |
| 2 | 2 | width, less 1 |
| 4 | 4 | centre x and y, 2 bytes each |
| 8 | 16 | first x, first y, last x, last y of the part that is stored, 4 bytes each |
| 24 | | the rows |

The rows go from the first y to the last y, both included. Each starts at the first x. A row is a chain of codes. The lowest bit of a byte is a mark, and the other 7 bits are a count:

| Count | Mark | Meaning |
|---|---|---|
| 0 | 1 | a byte follows: that many clear pixels |
| 0 | 0 | end of the row |
| not 0 | 0 | a byte follows: a colour, to be repeated |
| not 0 | 1 | that many colours follow |

**Palette.** The number of colours (4 bytes), then 4 bytes for each: the number of the colour, red, green and blue. The values go up to 63. Pictures can share a palette.

**Version 1.40.** The second number of each entry in the list is always 0. The entries go up in order, so a part ends where the next one starts. Nothing says what a part is:

| Part | How to tell |
|---|---|
| picture | its rows fit into the part |
| palette | 768 bytes, none above 63: 256 colours of red, green, blue |
| table of colours | 256 bytes: a new colour number for each colour number |
| empty | edges with very large numbers, no rows |

The pictures are built as above, but the first two numbers are the height and the width themselves in the examples that OpenReliant gives. A picture takes the nearest palette before it. Most StarLancer files have no palette. The game then uses one from another file, such as part 119 of `HUDHARD.SPR`.

## Open questions and notes

- That the older version belongs to the same library is a conclusion from the layout. No source says so.
- Game Extractor takes height and width without adding 1 and stops before the last row.
- LGeneral has a fixed palette for pictures that have none in the file.
- The first or last numbers can be less than 0. LGeneral and FPGE then start at 0.

## Sources

- Date: <https://en.wikipedia.org/wiki/Panzer_General>
- [`Viewer_SHP_110_SHPTEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_SHP_110_SHPTEX.java)
- [`Plugin_SHP_110`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_SHP_110.java)
- [`shp.c`](https://github.com/AndO3131/lgeneral/blob/44531356d159cc34d75024549d61afcdbe703654/lgeneral/lgc-pg/shp.c)
- [`load.c`](https://github.com/wino45/FPGE/blob/e4a763434b79d1f110026f8e7080e402bf189d22/src/load.c)
- [`spr.md`](https://github.com/OpenReliant/openreliant/blob/640467c615bc164965a5e6fb4a9c5b41e1c89bba/docs/formats/spr.md)
