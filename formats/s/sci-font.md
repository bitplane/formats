---
id: sci-font
name: "Sierra SCI font"
also_known_as: ["SCI font resource", "FON"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["fon"]
mime_types: []
platforms: ["DOS", "Windows", "Amiga", "Atari ST", "Classic Mac OS"]
developers: ["Sierra On-Line"]
first_released: "<=1988"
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

# Sierra SCI font

The bitmap font of Sierra's adventure games with the SCI engine. Each character has a size of its own. The format stayed the same through all versions of the engine.

## How to recognise it

There is no signature. In the games the fonts are resources of the kind "font" inside the resource files. The first number is 0 and the second is the number of characters.

The loose `.FON` files of Space Quest V begin with `87 20`.

## Versions and variants

The Macintosh versions of the 32-bit engine have the high byte first in the numbers.

## What opens it

| Program | What it does |
|---|---|
| [ScummVM](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/sci/graphics/scifont.cpp) | plays the games and draws text with these fonts |
| [FreeSCI](https://github.com/wjp/freesci-archive/blob/08218c16ae43f90fbc49ef13f240bb75c17e8e15/src/gfx/resource/sci_font.c) | an older free player for the same games |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ScummVM wiki, Font resource](https://wiki.scummvm.org/index.php/SCI/Specifications/Graphics/Font_resource): the format
- [ScummVM, `scifont.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/sci/graphics/scifont.cpp): the reader, with notes on faulty fonts
- [FreeSCI, `sci_font.c`](https://github.com/wjp/freesci-archive/blob/08218c16ae43f90fbc49ef13f240bb75c17e8e15/src/gfx/resource/sci_font.c): a second reader
- [ModdingWiki, Space Quest V Font](https://moddingwiki.shikadi.net/wiki/Space_Quest_V_Font): the loose files

## Samples

None recorded yet.

## Original software

- [King's Quest IV: The Perils of Rosella](https://archive.org/details/kq4_1988) (Sierra, 1988, DOS): one of the first games with the engine
- [Leisure Suit Larry 2](https://archive.org/details/leisure-suit-larry-ii_525) (Sierra, 1988, DOS): the 5.25-inch disks
- [Leisure Suit Larry 2, 3.5-inch disks](https://archive.org/details/leisuresuitlarry2720k) (DOS)
- [Police Quest II: The Vengeance](https://archive.org/details/policequest_2_msdos) (Sierra, November 1988, DOS)

## Related formats

[Sierra AGI view](../s/sierra-agi-view.md) and [Sierra AGI picture](../s/sierra-agi-picture.md) belong to the engine that Sierra used before.

## Technical specification

Numbers have 2 bytes, the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | 0. The wiki isn't sure, and the readers skip it |
| 2 | 2 | number of characters |
| 4 | 2 | height of a line of text |
| 6 | 2 for each character | offset of the character, from the start of the resource |

At each offset there is a character:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | width in pixels |
| 1 | 1 | height in pixels |
| 2 | | rows, the top one first |

Each row is filled up to whole bytes: (width + 7) / 8, rounded down. The highest bit is the leftmost pixel, and 1 is ink. The height of a line only says how far down the next line is. A character can be higher or lower.

**Loose files.** The `.FON` files of Space Quest V have 34 bytes before this: `87`, then `20` (32), the number of bytes to skip, and those 32 bytes. They mostly repeat the start of the font. Offsets still count from the start of the font, after these bytes.

For greyed text ScummVM leaves out every second pixel, in the way of a chessboard.

## Open questions and notes

- The wiki page gives the height first and the width second. Both programs read the width first.
- Some translated fan versions of the games have a wrong offset for character 127. ScummVM checks the offsets for this reason.

## Sources

- Date: [Wikipedia, Sierra Creative Interpreter](https://en.wikipedia.org/wiki/Sierra_Creative_Interpreter): the first game with the engine came out in 1988. The format is at least as old
- [ScummVM wiki, Font resource](https://wiki.scummvm.org/index.php/SCI/Specifications/Graphics/Font_resource)
- [ScummVM, `scifont.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/sci/graphics/scifont.cpp)
- [FreeSCI, `sci_font.c`](https://github.com/wjp/freesci-archive/blob/08218c16ae43f90fbc49ef13f240bb75c17e8e15/src/gfx/resource/sci_font.c)
- [ModdingWiki, Space Quest V Font](https://moddingwiki.shikadi.net/wiki/Space_Quest_V_Font): loose files
