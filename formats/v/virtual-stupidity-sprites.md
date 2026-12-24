---
id: virtual-stupidity-sprites
name: "Virtual Stupidity sprite module"
also_known_as: ["VNM", "Viacom New Media graphics"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["vnm", "000"]
mime_types: []
platforms: ["Windows"]
developers: ["Viacom New Media"]
first_released: "<=1995"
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

# Virtual Stupidity sprite module

The pictures of the adventure game Beavis and Butt-Head in Virtual Stupidity (1995). One file, called a sprite module in ScummVM, holds a part of the 256-colour palette and any number of sprites, backgrounds included.

## How to recognise it

The first four bytes are the 32-bit number 0x564E4D1A, the letters `VNM` and the byte 1A. With the low byte first, as for all other numbers, they stand in the file as `1A 4D 4E 56`; the wiki page doesn't say this outright. ScummVM passes over the number without a test. The third 32-bit number is the size of the file, and the sprite table offset at 0x18 must lie inside the file.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [ScummVM](https://www.scummvm.org/) | plays the game from its original files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- ScummVM: [`spritemodule.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/bbvs/spritemodule.cpp) for the file and [`graphics.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/bbvs/graphics.cpp) for the packing of the rows
- [ModdingWiki: Viacom New Media graphics](https://moddingwiki.shikadi.net/wiki/Viacom_New_Media_Graphics_File_Format): the same header, worked out from the files, with a packed picture written out row by row. The page calls itself preliminary.

## Samples

None recorded yet.

## Original software

Beavis and Butt-Head in Virtual Stupidity (Windows and PlayStation, 1995). ScummVM supports the Windows version.

## Related formats

None known.

## Technical specification

All numbers are 32 bits, little-endian. All offsets count from the start of the file.

| Offset | Meaning |
|---|---|
| 0x00 | 0x564E4D1A, from ModdingWiki |
| 0x04 | perhaps flags; not used by ScummVM |
| 0x08 | size of the file |
| 0x0C | offset of the palette |
| 0x10, 0x14 | offsets of two tables of flags, not used by ScummVM |
| 0x18 | offset of the sprite table |
| 0x1C | first colour that the palette sets |
| 0x20 | number of colours in the palette |
| 0x24 | number of sprites |

**Palette:** 3 bytes a colour (red, green, blue) with values from 0 to 63.

**Sprite table:** one offset for each sprite. It leads to a record of six numbers: offset of the pixels, type, width, height, and the x and y distance from the point where the sprite is placed.

**Type 1, packed:** the pixel offset leads to a table with one offset for each row. A row is a list of commands. A byte is read as a signed number: if it is negative, −n pixels are left clear; if not, n + 1 pixels follow, one byte each. The row ends when the width is reached.

**Any other type:** plain rows, one byte a pixel, top row first. ModdingWiki names only type 0 here.

## Open questions and notes

- The example code on ModdingWiki and ScummVM read the clear pixels of a packed row in different ways. The row written out on the wiki page fits ScummVM's signed count: `F8 00 19 FD 00 18 F7 00 0F FB` is 8 clear, 1 pixel, 3 clear, 1 pixel, 9 clear, 1 pixel, 5 clear, which makes 28.

## Sources

- [ModdingWiki: Viacom New Media graphics](https://moddingwiki.shikadi.net/wiki/Viacom_New_Media_Graphics_File_Format)
- <https://wiki.scummvm.org/index.php/Beavis_and_Butt-Head_in_Virtual_Stupidity>
- [`spritemodule.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/bbvs/spritemodule.cpp)
- [`graphics.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/bbvs/graphics.cpp)
