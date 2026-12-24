---
id: desktop-adventures-tiles
name: "Desktop Adventures tiles"
also_known_as: ["DESKTOP.DAW", "YODESK.DTA", "YODADEMO.DTA", "DAW", "DTA"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["daw", "dta"]
mime_types: []
platforms: ["Windows"]
developers: ["LucasArts"]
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

# Desktop Adventures tiles

The data file of the two Desktop Adventures by LucasArts: Indiana Jones and His Desktop Adventures (1996) and Star Wars: Yoda Stories (1997). One file holds the whole game apart from the sounds: the title picture, all tiles of 32 × 32 pixels, the maps and the texts. The palette is not in it, but in the program.

## How to recognise it

The file starts with the letters `VERS`, then the 32-bit number 512 (bytes `00 02 00 00`), then `STUP`. The names are fixed: `DESKTOP.DAW` for Indiana Jones, `YODESK.DTA` for Yoda Stories and `YODADEMO.DTA` for its demo.

## Versions and variants

The two games use the same sections for pictures. Their maps differ: in Yoda Stories the section `ZONE` has no length and `IZON` has more fields.

## What opens it

| Program | What it does |
|---|---|
| [mrcrowbar](https://github.com/moralrecordings/mrcrowbar) (Python library) | reads the title picture and the tiles; has the palette of Yoda Stories |
| [DesktopAdventuresToolkit](https://github.com/IceReaper/DesktopAdventuresToolkit) (Java) | takes both games apart into pictures and texts, and packs them again |
| [DesktopAdventures](https://github.com/shinyquagsire23/DesktopAdventures) (open source) | an engine that plays the games with the original files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Reverse Engineering Star Wars: Yoda Stories](https://trashworldnews.com/yoda-stories/) by Zach Barth: how the sections, tiles and maps were found, step by step
- mrcrowbar: [`deskadv.py`](https://github.com/moralrecordings/mrcrowbar/blob/e09f767b137d385ac00928f07214b0f11eac72f0/mrcrowbar/lib/games/deskadv.py), with the palette of Yoda Stories and a list of the kinds of tile
- DesktopAdventuresToolkit: [`TILE.java`](https://github.com/IceReaper/DesktopAdventuresToolkit/blob/b32ae4f31e6a2ba7991b1de32e2b1c31c34438a3/src/net/eiveo/original/sections/TILE.java), [`STUP.java`](https://github.com/IceReaper/DesktopAdventuresToolkit/blob/b32ae4f31e6a2ba7991b1de32e2b1c31c34438a3/src/net/eiveo/original/sections/STUP.java) and [`IZON.java`](https://github.com/IceReaper/DesktopAdventuresToolkit/blob/b32ae4f31e6a2ba7991b1de32e2b1c31c34438a3/src/net/eiveo/original/sections/IZON.java)
- An unfinished engine for ScummVM: [`resource.cpp`](https://github.com/digitall/scummvm-deskadv/blob/594f0cb8feca14017c0d6cb18a6889852ed60f6b/resource.cpp) with all sections, and [`palette.h`](https://github.com/digitall/scummvm-deskadv/blob/594f0cb8feca14017c0d6cb18a6889852ed60f6b/palette.h) with the palettes of both games

## Samples

None recorded yet.

## Original software

Indiana Jones and His Desktop Adventures (LucasArts, 1996, Windows 3.1) and Star Wars: Yoda Stories (LucasArts, 1997, Windows 95).

## Related formats

None known.

## Technical specification

All numbers are little-endian.

**Sections.** The file is a row of sections, each with a name of four letters. Nearly all have a 32-bit length after the name, which counts only the bytes that follow. `VERS` has no length, only the 32-bit version, 512. `ENDF` ends the file.

| Section | Content |
|---|---|
| `STUP` | the title picture |
| `SNDS` | names of the sound files |
| `TILE` | all tiles |
| `ZONE`, with `IZON`, `IZAX`, `IZX2`, `IZX3`, `IZX4`, `IACT` | the maps and what happens on them |
| `PUZ2`, `CHAR`, `CHWP`, `CAUX` | puzzles, characters and their weapons |
| `TNAM`, `ZNAM`, `PNAM`, `ANAM` | names of tiles, maps, procedures and actions |

`ZONE` in Yoda Stories has no length after its name.

**`STUP`.** One picture of 288 × 288 pixels, row by row from the top, one byte for a pixel, 82,944 bytes.

**`TILE`.** Records of 1,028 bytes until the length is used up:

| Offset | Size | Content |
|---|---|---|
| 0 | 4 | flags: the kind of tile |
| 4 | 1,024 | 32 × 32 pixels, one byte each, row by row from the top |

Colour 0 is clear where a tile lies over another one. Examples of the flags, as four bytes: `02 00 00 00` floor, `04 00 00 00` something that blocks the way, `01 01 01 00` the player, `01 01 02 00` an enemy. mrcrowbar lists about 35 of them.

**Maps.** An `IZON` section has the width and height as 16-bit numbers, a few other values, and then three 16-bit tile numbers for each place: the lower, middle and upper layer.

**Palette.** 256 colours, stored in the program file. In `YODESK.EXE` they are at offset 0x550EF, four bytes each: blue, green, red and an unused byte. The two games have different palettes. Some colours are changed while the game runs, for moving water and the like.

## Open questions and notes

- The length of `IZON` counts its own name and length field too, unlike the other sections.
- The offset of the palette is for one version of the program. The version in other editions wasn't checked.

## Sources

- Dates: Wikipedia on [Indiana Jones and His Desktop Adventures](https://en.wikipedia.org/wiki/Indiana_Jones_and_His_Desktop_Adventures) and [Yoda Stories](https://en.wikipedia.org/wiki/Star_Wars:_Yoda_Stories)
- [Reverse Engineering Star Wars: Yoda Stories](https://trashworldnews.com/yoda-stories/)
- [`deskadv.py`](https://github.com/moralrecordings/mrcrowbar/blob/e09f767b137d385ac00928f07214b0f11eac72f0/mrcrowbar/lib/games/deskadv.py)
- [`TILE.java`](https://github.com/IceReaper/DesktopAdventuresToolkit/blob/b32ae4f31e6a2ba7991b1de32e2b1c31c34438a3/src/net/eiveo/original/sections/TILE.java)
- [`STUP.java`](https://github.com/IceReaper/DesktopAdventuresToolkit/blob/b32ae4f31e6a2ba7991b1de32e2b1c31c34438a3/src/net/eiveo/original/sections/STUP.java)
- [`IZON.java`](https://github.com/IceReaper/DesktopAdventuresToolkit/blob/b32ae4f31e6a2ba7991b1de32e2b1c31c34438a3/src/net/eiveo/original/sections/IZON.java)
- [`resource.cpp`](https://github.com/digitall/scummvm-deskadv/blob/594f0cb8feca14017c0d6cb18a6889852ed60f6b/resource.cpp)
- [`palette.h`](https://github.com/digitall/scummvm-deskadv/blob/594f0cb8feca14017c0d6cb18a6889852ed60f6b/palette.h)
