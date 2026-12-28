---
id: arena-font
name: "Arena font (FONT_x.DAT)"
also_known_as: ["The Elder Scrolls: Arena font"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["dat"]
mime_types: []
platforms: ["DOS"]
developers: ["Bethesda Softworks"]
first_released: "<=1994"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "documentation"]
---

# Arena font (FONT_x.DAT)

The one-colour bitmap fonts of the game The Elder Scrolls: Arena. All letters of a font have the same height. How wide a letter is isn't stored: a program finds it from the pixels.

## How to recognise it

There is no signature. OpenTESArena only looks at the first byte, the height of the letters. The size of a file is then 95 + 190 × height, if nothing follows the last letter.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [OpenTESArena](https://github.com/afritz1/OpenTESArena) (C++, open source) | a new engine for Arena; reads the fonts |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- OpenTESArena, [`FontFile.cpp`](https://github.com/afritz1/OpenTESArena/blob/db340fcd27dd3725d924606015a5923f7391a94b/OpenTESArena/src/Assets/FontFile.cpp), taken from the older project WinArena

No second description was searched for beyond the UESP wiki, which refuses automatic readers.

## Samples

- The [disc image](https://archive.org/details/Arena_201601): `FONT_A.DAT` to `FONT_D.DAT`, `FONT_S.DAT`, `FONT4.DAT`, `ARENAFNT.DAT`, `CHARFNT.DAT` and `TEENYFNT.DAT` in `program files/Bethesda Softworks/Arena/ARENA` (not opened)

## Original software

- [Arena 1.06](https://archive.org/details/arena-106), the version on floppy disks
- [Arena](https://archive.org/details/Arena_201601), a disc image, `Arena.iso`
- [Arena](https://archive.org/details/TheElderScrollsArena_1020), with a demo, `arenadmo.zip`. The item says that Bethesda has made the game free

None of them was opened for this page.

## Related formats

- [IMG picture (The Elder Scrolls)](../e/elder-scrolls-img.md): the pictures of the game
- [Daggerfall font (FNT)](../d/daggerfall-font.md): the fonts of the next game

## Technical specification

| Offset | Size | Meaning |
|---|---|---|
| 0 | 95 | the heights; the engine takes the first byte for all letters |
| 95 | | the rows of the letters, 2 bytes each, low byte first |

There are 95 letters, numbers 33 to 127. Each has as many rows as the height says, from top to bottom. The highest bit is the left pixel, and a 1 is a pixel of the letter.

A letter is as wide as its last used column, and the engine adds one empty column. The space isn't stored. It gets the width of the exclamation mark.

## Open questions and notes

- The code names the first 95 bytes "counts" and uses only the first, so it is a guess that there is one height per letter.

## Sources

- Date: <https://en.wikipedia.org/wiki/The_Elder_Scrolls:_Arena>
- [`FontFile.cpp`](https://github.com/afritz1/OpenTESArena/blob/db340fcd27dd3725d924606015a5923f7391a94b/OpenTESArena/src/Assets/FontFile.cpp)
