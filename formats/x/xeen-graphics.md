---
id: xeen-graphics
name: "World of Xeen pictures (Might and Magic IV and V)"
also_known_as: ["Xeen sprite", "CC archive"]
kinds: ["raster", "game graphics, sprite or bitmap font", "animation", "document, catalogue or container"]
extensions: ["raw", "pal", "vga", "att", "mon", "obj", "fac", "sky", "til", "int", "icn", "cc"]
mime_types: []
platforms: ["MS-DOS"]
developers: ["New World Computing"]
first_released: "<=1992"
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

# World of Xeen pictures (Might and Magic IV and V)

Graphics of Might and Magic IV: Clouds of Xeen, Might and Magic V: Darkside of Xeen and Swords of Xeen. Nearly all pictures are sprites in one packed layout, whatever their ending. Full screens are plain, and palettes and fonts have files of their own. All of them are kept in archives with the ending `.CC`, where the files have only a code in place of a name.

## How to recognise it

There are no marks. The archives are `XEEN.CC`, `DARK.CC`, `INTRO.CC` and, in Swords of Xeen, `SWRD.CC`. Inside, a `.raw` file has 64,000 bytes, a `.pal` file 768 and the font `fnt` 4,352.

## Versions and variants

| Ending | Content |
|---|---|
| `.vga` `.att` `.mon` `.obj` `.fac` `.sky` `.til` `.int` `.icn` and others | sprites: walls, monsters, things, faces, skies, buttons |
| `.raw` | full screen of 320×200 |
| `.pal` | palette |
| `fnt` | font in two sizes |

## What opens it

| Program | What it does |
|---|---|
| [XeenTools](https://github.com/HiPhish/XeenTools) | tools in C that take sprites, screens, palettes and the font out of the archives |
| [ScummVM](https://www.scummvm.org/) | shows them in the games |
| [OpenXeen](https://github.com/busyDuckman/OpenXeen) | rebuild of the games in Java, no longer worked on |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- XeenTools: [`sprite_tool.c`](https://github.com/HiPhish/XeenTools/blob/e4774adaba2688cb187bbafaa380386b3843ff4a/Source/sprite/sprite_tool.c), [`raw_tool.h`](https://github.com/HiPhish/XeenTools/blob/e4774adaba2688cb187bbafaa380386b3843ff4a/Source/raw/raw_tool.h) and [`fnt_tool.h`](https://github.com/HiPhish/XeenTools/blob/e4774adaba2688cb187bbafaa380386b3843ff4a/Source/fnt/fnt_tool.h), which explains the font
- ScummVM: [`sprites.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/mm/shared/xeen/sprites.cpp), [`cc_archive.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/mm/shared/xeen/cc_archive.cpp), [`screen.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/mm/xeen/screen.cpp) and [`font.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/mm/xeen/font.cpp)
- Xeen Wiki: <https://xeen.fandom.com/wiki/Sprite_File_Format> (not checked: the site refuses automated readers)

## Samples

None recorded yet.

## Original software

Might and Magic IV and V, and Swords of Xeen, for MS-DOS.

## Related formats

- [Might and Magic I pictures (DTA, SCREEN)](../m/might-and-magic-1-graphics.md) and [Might and Magic II pictures (.16, .4)](../m/might-and-magic-2-graphics.md), from earlier games of the series

## Technical specification

All numbers are little-endian.

### Sprite

A 16-bit number of frames, then for each frame two 16-bit places of cells. The second is drawn on top of the first, or is 0. A cell has:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | x of the pixels |
| 2 | 2 | width |
| 4 | 2 | y of the pixels |
| 6 | 2 | height |

The rows follow. The first byte of a row is the number of bytes after it. If it is 0, the next byte plus one is a number of empty rows. Otherwise the next byte is the x where the row starts, and it is part of the count. Commands follow, with a number *n* in the low 5 bits:

| Top 3 bits | Meaning |
|---|---|
| 0, 1 | the whole byte plus one is a number of plain pixels |
| 2 | repeat the next byte *n* + 3 times |
| 3 | copy *n* + 4 bytes from an earlier place in the file: a 16-bit distance back, counted from the byte after it |
| 4 | repeat the next two bytes *n* + 2 times |
| 5 | leave *n* + 1 pixels clear |
| 6, 7 | shading: the next byte is the first colour; the low 3 bits plus 3 are the number of pixels |

In shading, two steps are added in turn after each pixel. Bits 3 to 5 pick the pair: (0, 1), (1, 1), (2, 2), (3, 3), (0, −1), (−1, −1), (−2, −2) or (−3, −3).

### Screen and palette

A `.raw` file has 320×200 pixels of one byte. A `.pal` file has 256 colours of red, green and blue with 6 bits each.

### Font

128 large letters, then 128 small ones, all of 8×8 pixels. A row has 16 bits, 2 for each pixel, with the left pixel in the lowest bits; 0 is clear. Then the widths follow in one byte each, 128 for each size.

### Archive (`.CC`)

A 16-bit number of files, then 8 bytes for each file. These are scrambled: rotate each byte left by 2 bits and add a number that starts at AC hex and grows by 67 hex with each byte. Then:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | code of the name |
| 2 | 3 | place |
| 5 | 2 | size |
| 7 | 1 | 0 |

The code starts with the first letter of the name in capitals. For each further letter it is rotated right by 7 bits and the letter is added. A name of four hexadecimal digits is its own code. The data of a file is combined with 35 hex by exclusive or.

## Open questions and notes

- OpenXeen lists Might and Magic III as work in progress. Its files weren't compared here.

## Sources

- Date: <https://en.wikipedia.org/wiki/Might_and_Magic_IV:_Clouds_of_Xeen>
- [`sprite_tool.c`](https://github.com/HiPhish/XeenTools/blob/e4774adaba2688cb187bbafaa380386b3843ff4a/Source/sprite/sprite_tool.c)
- [`raw_tool.h`](https://github.com/HiPhish/XeenTools/blob/e4774adaba2688cb187bbafaa380386b3843ff4a/Source/raw/raw_tool.h)
- [`fnt_tool.h`](https://github.com/HiPhish/XeenTools/blob/e4774adaba2688cb187bbafaa380386b3843ff4a/Source/fnt/fnt_tool.h)
- [`sprites.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/mm/shared/xeen/sprites.cpp)
- [`cc_archive.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/mm/shared/xeen/cc_archive.cpp)
- [`screen.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/mm/xeen/screen.cpp)
- [`font.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/mm/xeen/font.cpp)
