---
id: duke-nukem-ii-czone
name: "Duke Nukem II map tiles (CZone)"
also_known_as: []
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["mni"]
mime_types: []
platforms: ["DOS"]
developers: ["Apogee Software"]
first_released: "<=1993"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "documentation"]
---

# Duke Nukem II map tiles (CZone)

The squares for the maps of the DOS game Duke Nukem II. One file has two sets of 8x8 pictures with 16 colours, and a list that tells the game how each square behaves.

## How to recognise it

The files are called `CZONE` with a number and `.MNI`. Each is 42,000 bytes: 3,600 for the list, 32,000 and 6,400 for the two sets. There is no signature.

## Versions and variants

None found.

## What opens it

| Program | What it does |
|---|---|
| [RigelEngine](https://github.com/lethal-guitar/RigelEngine) (open source) | a new engine for the game; reads the files |
| [libgamegraphics](https://github.com/Malvineous/libgamegraphics) (open source; used by Camoto) | reads and writes the pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ModdingWiki: Duke Nukem II CZone Format](https://moddingwiki.shikadi.net/wiki/Duke_Nukem_II_CZone_Format), based on work by Dave Bollinger
- [RigelEngine: `resource_loader.cpp`](https://github.com/lethal-guitar/RigelEngine/blob/30afeff8f0b105eac77ee0a2fbd54b06e1a49b60/src/assets/resource_loader.cpp), function `loadCZone`
- [libgamegraphics: `tls-nukem2-czone.cpp`](https://github.com/Malvineous/libgamegraphics/blob/8f9e0ef96e9a1731798db5651bc8daf76bd33f0c/src/tls-nukem2-czone.cpp)

## Samples

None recorded yet.

## Original software

[RGB Classic Games: Duke Nukem II](https://www.classicdosgames.com/game/Duke_Nukem_II.html) has the shareware version.

## Related formats

- [Apogee EGA tiles (Cosmo, Major Stryker, Duke Nukem II)](../a/apogee-ega-tiles.md): the same kind of pixels, in Apogee's other files
- [Duke Nukem II graphics](../d/duke-nukem-ii-graphics.md): full screens, palettes and the list of the figures

## Technical specification

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2,000 | how the 1,000 plain squares behave, 2 bytes each |
| 2,000 | 1,600 | the same for the 160 squares with a mask, 10 bytes each; only the first 2 are used |
| 3,600 | 32,000 | 1,000 plain squares, 32 bytes each |
| 35,600 | 6,400 | 160 squares with a mask, 40 bytes each |

Numbers are low byte first.

**Pixels.** A square is 8 rows. Each row is one byte for each plane, left pixel in the high bit: blue, green, red, intensity. Squares with a mask have the mask byte first, and a set bit there is a clear pixel. The sets are meant to be shown 40 squares wide. The palette is in other files.

**Behaviour**, one bit each:

| Bit | Meaning |
|---|---|
| 0, 1, 2, 3 | solid from above, from below, on the left, on the right (the wiki says: blocks going down, up, left, right) |
| 4 | moving: this square and the next three |
| 5 | drawn in front of the figures |
| 6 | burns away when shot |
| 7 | the player can hang from it |
| 8, 9 | conveyor belt to the left, to the right |
| 10 | fast movement |
| 14 | can be climbed |

The other bits are not used.

## Open questions and notes

None recorded yet.

## Sources

- [RGB Classic Games: Duke Nukem II](https://www.classicdosgames.com/game/Duke_Nukem_II.html) (year)
- [ModdingWiki: Duke Nukem II CZone Format](https://moddingwiki.shikadi.net/wiki/Duke_Nukem_II_CZone_Format)
- [RigelEngine: `resource_loader.cpp`](https://github.com/lethal-guitar/RigelEngine/blob/30afeff8f0b105eac77ee0a2fbd54b06e1a49b60/src/assets/resource_loader.cpp)
- [libgamegraphics: `tls-nukem2-czone.cpp`](https://github.com/Malvineous/libgamegraphics/blob/8f9e0ef96e9a1731798db5651bc8daf76bd33f0c/src/tls-nukem2-czone.cpp)
