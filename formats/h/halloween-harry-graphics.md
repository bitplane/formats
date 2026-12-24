---
id: halloween-harry-graphics
name: "Halloween Harry tiles and sprites (CHR, HSB, ICO)"
also_known_as: ["Alien Carnage graphics"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["chr", "hsb", "ico"]
mime_types: []
platforms: ["DOS"]
developers: ["Interactive Binary Illusions", "SubZero Software"]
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

# Halloween Harry tiles and sprites (CHR, HSB, ICO)

Map tiles, sprites and small pictures from the DOS game Halloween Harry, which was later named Alien Carnage. All three kinds are lists of plain 256-colour pictures. The colours are in the game's map files.

## How to recognise it

There is no signature. A `.chr` file is always 65,280 bytes long. The other two can be tested by going from one picture to the next: the last must end at the end of the file. These `.ico` files have nothing to do with [Windows icons](../i/ico.md).

## Versions and variants

| Extension | Holds | Before each picture |
|---|---|---|
| `.chr` | 255 map tiles, one file for each of the four missions | nothing; all are 16x16 |
| `.ico` | pictures of any size | width and height |
| `.hsb` | all sprites of the game | 4 unknown bytes, width and height |

## What opens it

| Program | What it does |
|---|---|
| [libgamegraphics](https://github.com/Malvineous/libgamegraphics) (open source; used by Camoto) | reads and writes all three |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

Nothing from the makers was found. ModdingWiki describes each kind, and libgamegraphics is the source of a reader:

- ModdingWiki: [CHR](https://moddingwiki.shikadi.net/wiki/CHR_Format_(Halloween_Harry)), [HSB](https://moddingwiki.shikadi.net/wiki/HSB_Format_(Halloween_Harry)), [ICO](https://moddingwiki.shikadi.net/wiki/ICO_Format_(Halloween_Harry))
- libgamegraphics: [`tls-harry-chr.cpp`](https://github.com/Malvineous/libgamegraphics/blob/8f9e0ef96e9a1731798db5651bc8daf76bd33f0c/src/tls-harry-chr.cpp), [`tls-harry-hsb.cpp`](https://github.com/Malvineous/libgamegraphics/blob/8f9e0ef96e9a1731798db5651bc8daf76bd33f0c/src/tls-harry-hsb.cpp), [`tls-harry-ico.cpp`](https://github.com/Malvineous/libgamegraphics/blob/8f9e0ef96e9a1731798db5651bc8daf76bd33f0c/src/tls-harry-ico.cpp) and, for the colours, [`pal-gmf-harry.cpp`](https://github.com/Malvineous/libgamegraphics/blob/8f9e0ef96e9a1731798db5651bc8daf76bd33f0c/src/pal-gmf-harry.cpp)

## Samples

None recorded yet.

## Original software

The makers released the game as freeware in 2007. [RGB Classic Games](https://www.classicdosgames.com/game/Halloween_Harry.html) has it, with the older shareware versions.

## Related formats

None known.

## Technical specification

Numbers are 2 bytes, low byte first. Pixels are one byte each, rows from the top. Colour 0 is clear in the sprites.

- **`.chr`**: 255 tiles of 256 bytes, one after another.
- **`.ico`**: width, height, pixels; repeated to the end of the file.
- **`.hsb`**: 4 bytes the game doesn't use, width, height, pixels; repeated to the end. The known file has 467 pictures in 462,848 bytes. Some are only 1x1.

The files are stored in the game's group files, such as `HARRY.-0`.

**Colours.** They are in the `.gmf` map files, which start with `11` and the text `SubZero Game File`. At offset 29 there are 768 bytes: red, green and blue for 256 colours, 0 to 63 each. libgamegraphics uses the first map of the same mission for a `.chr` file.

## Open questions and notes

None recorded yet.

## Sources

- [RGB Classic Games: Alien Carnage](https://www.classicdosgames.com/game/Halloween_Harry.html) (year and makers)
- [CHR](https://moddingwiki.shikadi.net/wiki/CHR_Format_(Halloween_Harry))
- [HSB](https://moddingwiki.shikadi.net/wiki/HSB_Format_(Halloween_Harry))
- [ICO](https://moddingwiki.shikadi.net/wiki/ICO_Format_(Halloween_Harry))
- [`tls-harry-chr.cpp`](https://github.com/Malvineous/libgamegraphics/blob/8f9e0ef96e9a1731798db5651bc8daf76bd33f0c/src/tls-harry-chr.cpp)
- [`tls-harry-hsb.cpp`](https://github.com/Malvineous/libgamegraphics/blob/8f9e0ef96e9a1731798db5651bc8daf76bd33f0c/src/tls-harry-hsb.cpp)
- [`tls-harry-ico.cpp`](https://github.com/Malvineous/libgamegraphics/blob/8f9e0ef96e9a1731798db5651bc8daf76bd33f0c/src/tls-harry-ico.cpp)
- [`pal-gmf-harry.cpp`](https://github.com/Malvineous/libgamegraphics/blob/8f9e0ef96e9a1731798db5651bc8daf76bd33f0c/src/pal-gmf-harry.cpp)
