---
id: heroes-2-icn
name: "Heroes of Might and Magic II ICN"
also_known_as: ["ICN sprite"]
kinds: ["game graphics, sprite or bitmap font", "animation"]
extensions: ["icn"]
mime_types: []
platforms: ["DOS", "Windows", "Classic Mac OS"]
developers: ["New World Computing"]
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

# Heroes of Might and Magic II ICN

The sprites of the strategy game Heroes of Might and Magic II: heroes, monsters, buttons, letters and pieces of the map. One file has a series of pictures with clear parts and shadows. The files are packed together in the game's `.agg` archives.

## How to recognise it

There is no signature. The first 2 bytes are the number of pictures, the next 4 the size of all that follows, so that number is the file size less 6. Then comes a list with 13 bytes for each picture.

## Versions and variants

| Kind | What changed |
|---|---|
| colour | pixels are palette numbers; shadows and other effects |
| one colour | pixels are only set or clear; used for example for letters |

## What opens it

| Program | What it does |
|---|---|
| [fheroes2](https://github.com/ihhub/fheroes2) | an open rebuild of the game. Its tool `icn2img` turns the files into pictures |
| [Universal Editor](https://github.com/alcexhim/UniversalEditor) | has a reader for the format (not checked further) |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [`agg_file.h`](https://github.com/ihhub/fheroes2/blob/89bd46b86b7f9f42447938fe8bbc6bcef5de831b/src/engine/agg_file.h), [`image_tool.cpp`](https://github.com/ihhub/fheroes2/blob/89bd46b86b7f9f42447938fe8bbc6bcef5de831b/src/engine/image_tool.cpp) and [`icn2img.cpp`](https://github.com/ihhub/fheroes2/blob/89bd46b86b7f9f42447938fe8bbc6bcef5de831b/src/tools/icn2img.cpp) of fheroes2: header and decoder
- [ICN notes](https://github.com/sushi-shi/homm2-decomp/blob/7b2d92806c9dd7b061d0ca481ff7629fbb07829e/docs/icon-format.md) of homm2-decomp: what the game itself does with each byte. The repository has files for Claude (`.claude`), and most commits are marked as written with it

## Samples

- The [demo](https://archive.org/details/HeroesofMightandMagicIITheSuccessionWars_1020) has the archive `DATA/HEROES2.AGG` (43,362,148 bytes), which should hold such files. It wasn't opened

## Original software

- [demo of The Succession Wars](https://archive.org/details/HeroesofMightandMagicIITheSuccessionWars_1020), 1996 (`h2demo.zip`)
- [The Succession Wars, German disc](https://archive.org/details/heroes-of-might-and-magic-ii), 1996
- [The Succession Wars for the Macintosh](https://archive.org/details/heroes-of-might-and-magic-ii-the-succession-war-us-1996-mac), version 1.0, 1996, American release
- [The Price of Loyalty](https://archive.org/details/PCD_520-D91), the expansion, 1997
- [Heroes of Might and Magic 2: Gold Edition](https://www.gog.com/en/game/heroes_of_might_and_magic_2_gold_edition), sold by GOG

None of them was opened for this page.

## Related formats

- [Heroes of Might and Magic III PCX](../h/heroes-3-pcx.md): still pictures of the next game in the series

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | number of pictures |
| 2 | 4 | size of the rest of the file |
| 6 | 13 each | list of the pictures |

An entry of the list:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | horizontal shift, with sign |
| 2 | 2 | vertical shift, with sign |
| 4 | 2 | width |
| 6 | 2 | height |
| 8 | 1 | low 5 bits: number of animation frames; bit 5: picture with one colour |
| 9 | 4 | place of the pixels, counted from offset 6 of the file |

homm2-decomp says that the game never reads the byte at offset 8. It knows from its own code which files have one colour.

### Pixels in colour

Rows run from the top, pixels from the left. Each byte is a command:

| Byte | Meaning |
|---|---|
| 0 | end of the row; the rest of it stays clear |
| 0x01 to 0x7F | this many palette numbers follow |
| 0x80 | end of the picture |
| 0x81 to 0xBF | skip (byte − 0x80) clear pixels |
| 0xC0 | shadow or other effect, see below |
| 0xC1 | the next byte is a count, the byte after it a palette number to repeat |
| 0xC2 to 0xFF | repeat the next byte (byte − 0xC0) times |

After 0xC0 comes a byte t. Its two lowest bits are the number of pixels; if they are 0, the number is in the next byte. If bit 6 of t is set, the pixels below are changed by table number (t AND 0x3C) / 4 of the game: tables 0 to 3 make them darker, and the first is the strongest; tables 4 to 8 make them lighter, and the first is the strongest. If bit 6 is not set, the pixels stay clear. Bit 7 marks pixels that the game can paint in a colour of its choice, such as the line around a chosen monster.

### Pixels in one colour

| Byte | Meaning |
|---|---|
| 0 | end of the row |
| 0x01 to 0x7F | this many pixels are set; no bytes follow |
| 0x80 | end of the picture |
| 0x81 to 0xFF | skip (byte − 0x80) clear pixels |

The palette is a file of its own with 256 × 3 bytes.

## Open questions and notes

- homm2-decomp counts twelve tables, 0 to 11, and found shipped files that ask for higher numbers. fheroes2 draws nothing for the numbers that it doesn't know.
- The archive around the files (`.agg`) starts with a 2-byte count and 12 bytes for each file: a number made from the name, the place and the size. The names, 15 bytes each, are at the end of the archive.
- The game has two more picture kinds in its archives: [ground pieces](../h/heroes-2-til.md) (`.til`) and [black and white cursors](../h/heroes-2-bmp.md) (`.bmp`).

## Sources

- [`agg_file.h`](https://github.com/ihhub/fheroes2/blob/89bd46b86b7f9f42447938fe8bbc6bcef5de831b/src/engine/agg_file.h)
- [`image_tool.cpp`](https://github.com/ihhub/fheroes2/blob/89bd46b86b7f9f42447938fe8bbc6bcef5de831b/src/engine/image_tool.cpp)
- [`icn2img.cpp`](https://github.com/ihhub/fheroes2/blob/89bd46b86b7f9f42447938fe8bbc6bcef5de831b/src/tools/icn2img.cpp)
- [ICN notes](https://github.com/sushi-shi/homm2-decomp/blob/7b2d92806c9dd7b061d0ca481ff7629fbb07829e/docs/icon-format.md)
