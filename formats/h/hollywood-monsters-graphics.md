---
id: hollywood-monsters-graphics
name: "Hollywood Monsters pictures"
also_known_as: ["RESOURCE"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: []
mime_types: []
platforms: ["DOS", "Windows"]
developers: ["Pendulo Studios"]
first_released: "<=1997"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# Hollywood Monsters pictures

Screens and sprites of the Spanish adventure game Hollywood Monsters (Pendulo Studios, 1997). They are parts of the numbered files `RESOURCE.` with three digits. ScummVM also has a small format of its own to lay translated pictures over the original ones.

## How to recognise it

The files have no mark. They start with a table of offsets, then one of sizes.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [ScummVM](https://www.scummvm.org/) | plays the game from its original files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- ScummVM: [`resource.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/hollywood/resource.cpp) for the files, [`monsters/graphics.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/hollywood/monsters/graphics.cpp) for the pictures and [`image_translation.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/hollywood/image_translation.cpp) for the translations
- One search found no other description. [Hollywood Monsters Enhanced](https://github.com/Korvonordico/hollywood-monsters-enhanced) is a launcher for the original program and doesn't read the pictures.

## Samples

None recorded yet.

## Original software

Hollywood Monsters, 1997, for DOS and Windows.

## Related formats

None known.

## Technical specification

All numbers are little-endian. One byte a pixel. Palettes have 768 bytes, red, green and blue from 0 to 63.

**File:** 32-bit offsets of all parts, then their 32-bit sizes. The number of parts is fixed in the program, not in the file. What a part holds is known only to the program too. `RESOURCE.000` has one byte in front of the two tables, and 100 parts.

**Plain picture:** pixels by rows, without a size.

**Block list:** a 16-bit number of blocks, then each block with x, y and length (16 bits each) and that many pixels, all in one row.

**Sprites:** a table of records, one for each frame, then the data:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | offset of the frame, counted from the end of the table |
| 4 | 2 | x |
| 6 | 2 | width |
| 8 | 2 | first row |
| 10 | 2 | last row |
| 12 | 2 | number of pieces |

A piece is x and y (16 bits each), a byte with the length, and that many pixels in one row. What no piece covers is clear.

**Font:** part 44 of `RESOURCE.000` has the pixels, one byte each by rows, and part 45, right behind it, 5 bytes for each letter: offset in the pixels (16 bits), rows to leave above it, height, width. A pixel of 1 is the letter, 2 or 3 its shadow, anything else is clear. The next letter starts 2 pixels less than the width to the right. Which letter belongs to which character is in the program.

**Translated pictures of ScummVM:** an index file `monsters.` + language + `.idx` starts with `HMTI` and the version 1. It names the parts to change. For each there is a [BMP](../b/bmp.md) file with 256 colours, and a `.mask` file with one byte for each pixel: 1 where the translated picture is used, 0 where the original stays.

## Open questions and notes

None recorded yet.

## Sources

- <https://wiki.scummvm.org/index.php/Hollywood_Monsters>
- [`resource.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/hollywood/resource.cpp)
- [`monsters/graphics.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/hollywood/monsters/graphics.cpp)
- [`image_translation.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/hollywood/image_translation.cpp)
- [Hollywood Monsters Enhanced](https://github.com/Korvonordico/hollywood-monsters-enhanced)
