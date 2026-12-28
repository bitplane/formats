---
id: dungeon-master-graphics-dat
name: "Dungeon Master GRAPHICS.DAT"
also_known_as: ["Chaos Strikes Back GRAPHICS.DAT", "Dungeon Master II GRAPHICS.DAT"]
kinds: ["document, catalogue or container", "game graphics, sprite or bitmap font"]
extensions: ["dat"]
mime_types: []
platforms: ["Atari ST", "Amiga", "Apple IIGS", "DOS", "Classic Mac OS", "FM Towns", "NEC PC-98", "Sharp X68000", "Sega CD"]
developers: ["FTL Games"]
first_released: "<=1987"
date_basis: "sourced limit: the year of the first game"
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

# Dungeon Master GRAPHICS.DAT

The file with all pictures, sounds, texts and the font of Dungeon Master (1987), Chaos Strikes Back and Dungeon Master II by FTL Games. The items have no names and no mark for their kind; the program knows them by number. Pictures have 16 colours, and in Dungeon Master II up to 256.

## How to recognise it

Later versions start with the number 0x8001, Dungeon Master II with 0x8005 (0x8004 on the FM Towns), in the byte order of the machine. The first versions have no signature and start with the number of items, 562 to 575.

## Versions and variants

| Layout | Used by |
|---|---|
| 1, no signature | Dungeon Master on the Atari ST, Amiga 2.x, Apple IIGS and FM Towns; Chaos Strikes Back on the Atari ST |
| 2, 0x8001 | Dungeon Master for PC 3.4, Amiga 3.6, X68000 and PC-98; Chaos Strikes Back on other machines |
| 3, 0x8005 | Dungeon Master II |

The byte order is low byte first on the PC, PC-98, FM Towns and Apple IIGS, and high byte first on the Atari ST, Amiga, X68000, Macintosh and Sega CD. Some versions of Dungeon Master II split the file into two that have to be joined.

## What opens it

| Program | What it does |
|---|---|
| [ScummVM](https://www.scummvm.org/) | has an engine for Dungeon Master that reads layouts 1 and 2 |
| [Dungeon Master Encyclopaedia](http://dmweb.free.fr/) | offers tools by players: extractors and editors |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Dungeon Master Encyclopaedia, data files](http://dmweb.free.fr/community/documentation/file-formats/data-files/): the archive, the kinds of item and what every version holds
- [Dungeon Master II data files notes](http://dmweb.free.fr/community/documentation/file-formats/dungeon-master-ii-data-files-notes/), by kentaro.k-21: the packing with 256 colours
- [ScummVM, `gfx.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/dm/gfx.cpp): functions `loadGraphics`, `loadIntoBitmap` and `loadFNT1intoBitmap`; [`lzw.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/dm/lzw.cpp)

## Samples

None recorded yet.

## Original software

- [Dungeon Master](https://archive.org/details/001008-DungeonMaster), FTL Games, 1989, floppy image for DOS
- [Dungeon Master, Sharp X68000](https://archive.org/details/dungeon_master_1989_ftl_disk_1_x68k), 1989, disk 1
- [Dungeon Master, Apple IIGS](https://archive.org/details/a2gs_Dungeon_Master_1989_FTL_a), 1989
- [Dungeon Master II: The Legend of Skullkeep](https://archive.org/details/003093-DungeonMaster2TheLegendOfSkullkeep), 1994, floppy images for DOS

## Related formats

None known.

## Technical specification

**The archive.** All numbers have 2 bytes, except one.

| Layout | Header |
|---|---|
| 1 | number of items; size of each item in the file; size of each item after unpacking |
| 2 | 0x8001; number of items; the two lists of sizes as above; then 4 bytes about each item |
| 3 | 0x8005; number of items; size of the first item (4 bytes); size of each other item (2 bytes) |

The items follow in order without gaps. If the two sizes of an item differ, it is packed with LZW, which only the versions for the Atari ST do.

**LZW.** Codes grow from 9 to 12 bits and are stored lowest bit first. Codes 0 to 255 are single bytes, 256 empties the table, and the first new code is 257. The width grows by one when the next new code no longer fits it. Codes come in groups of eight, so a group has as many bytes as a code has bits. When the width changes or the table is emptied, the rest of the group is skipped and a new one starts. After a 256 the width is 9 again and the next new code is 256: the first code after it adds an entry too. With 4096 entries the table is full and stays as it is.

The bytes that come out are packed once more: 0x90 followed by a number n above 1 repeats the last byte, so that it stands there n times in all. 0x90 followed by 0 is a plain 0x90.

**Pictures with 16 colours, first form** (IMG1 and IMG2 in the description). Width and height (2 bytes each), then commands. A command starts with a byte. Its high half is the command, its low half c a colour. Pixels run from the top left over the ends of rows.

| High half | What to do |
|---|---|
| 0 to 7 | that number + 1 pixels of colour c |
| 8 | next byte + 1 pixels of colour c |
| C | next 2 bytes + 1 pixels of colour c |
| B | copy next byte + 1 pixels from the row above, then one pixel of colour c |
| F | copy next 2 bytes + 1 pixels from the row above, then one pixel of colour c |
| 9 | the next byte is n. If n is even: one pixel of colour c, then n pixels, half a byte each, high half first. If n is odd: n + 1 such pixels, and c isn't used |
| D | the same with n in 2 bytes |
| A, E | see-through pixels; only in animation files |

**Pictures with 16 colours, second form** (IMG3 and IMG4). Width and height, then six colours of half a byte each, then commands of half bytes, high half first. In a command the lowest three bits tell the colour: 0 to 5 is one of the six, 6 copies from the row above, 7 means that the next half byte is the colour. If the highest bit is 0, it is one pixel. If it is 1, a length follows (after the colour):

- a half byte below 15: that number + 2 pixels
- 15, then two half bytes that make a number below 255: that number + 17
- 15, then two of 15, then four half bytes: the number itself

If the width is odd, ScummVM adds one pixel to each row in memory, which isn't in the data.

**Overlays** of Dungeon Master II (IMG7 and IMG8) work like the second form, but have five colours of half a byte in the header. The commands start right after them, in the middle of a byte. Colour 5 is see-through.

**Pictures with 256 colours, packed** (IMG9 and IMGA). A header of 8 bytes: width and height (2 bytes each; the highest 6 bits aren't part of the height and are mostly 0x7C00), 2 bytes, a byte with the kind of packing, 2 or 3, and a byte. Then comes LZSS: a byte with eight flags, lowest bit first. A 1 is one pixel, a 0 a copy with two bytes a and b:

| Kind | Distance back | Length |
|---|---|---|
| 2 | (a >> 4) + 16 × b | (a AND 15) + 3 |
| 3 | (a >> 5) + 8 × b | (a AND 31) + 3 |

A distance of 1 is the pixel before. A copy can run into itself.

**Pictures that aren't packed:** Dungeon Master II has some with a header of 10 bytes: width and height (the top bit is a flag), bits for each pixel (8 or 4), and the height twice more. The pixels follow, with 4 bits the high half first, and then maybe 16 bytes that choose the 16 colours from the large palette.

**Font:** 128 letters of 5 × 6 pixels: first the top row of all letters, one byte each, then the next row. The lowest five bits count, the highest of them is the left pixel.

## Open questions and notes

- The description puts the height of a packed picture with 256 colours in a plain number, but the example in the notes has `07 7C` for 7 rows. How many of the high bits belong to the mark isn't said; the six above are a guess from 0x7C.
- ScummVM leaves out command D of the first form. A picture with it would come out wrong there.
- The palettes of the games are partly in the program and not in this file.

## Sources

- Date: <https://en.wikipedia.org/wiki/Dungeon_Master_(video_game)>
- [Dungeon Master Encyclopaedia, data files](http://dmweb.free.fr/community/documentation/file-formats/data-files/)
- [Dungeon Master II data files notes](http://dmweb.free.fr/community/documentation/file-formats/dungeon-master-ii-data-files-notes/)
- [ScummVM, `gfx.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/dm/gfx.cpp)
- [`lzw.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/dm/lzw.cpp)
