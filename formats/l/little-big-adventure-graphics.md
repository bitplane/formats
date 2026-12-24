---
id: little-big-adventure-graphics
name: "Little Big Adventure graphics"
also_known_as: ["LSP", "BRK", "LFN", "LIM", "LSR", "LSH", "Relentless", "Twinsen's Odyssey"]
kinds: ["raster", "vector", "game graphics, sprite or bitmap font"]
extensions: ["hqr"]
mime_types: []
platforms: ["DOS", "Windows", "FM Towns"]
developers: ["Adeline Software International"]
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
needs: ["date", "samples"]
---

# Little Big Adventure graphics

Sprites, room bricks, letters, full screens and line drawings of Little Big Adventure (1994, also sold as Relentless) and Little Big Adventure 2 (1997, Twinsen's Odyssey), by Adeline Software. They are entries without names in the games' `.hqr` archives. Sprites and bricks share one kind of run-length coding.

The names of the kinds below, with their endings, were made up by the players who worked them out.

## How to recognise it

The entries have no marks, so the archive and the number of the entry tell what they are. A sprite starts with a table of 32-bit places, the first of which is the size of the table. In `LBA_BRK.HQR` everything is a brick.

## Versions and variants

| Kind | Ending used by players | Game | Where |
|---|---|---|---|
| Sprite | `.lsp` | 1 and 2 | `SPRITES.HQR` |
| Raw sprite, not packed | `.lsr` | 2 | not named by the source |
| Brick, a piece of the map | `.brk` | 1 and 2 | `LBA_BRK.HQR` in the first game |
| Full screen or texture | `.lim` | 1 and 2 | `RESS.HQR` and others |
| Texture with a palette | none | 2 | an entry of 131,884 bytes |
| Font | `.lfn` | 1 and 2 | second entry of `RESS.HQR` |
| Shape, a line drawing | `.lsh` | 2 | 47th entry of `RESS.HQR` |

## What opens it

| Program | What it does |
|---|---|
| [ScummVM](https://www.scummvm.org/) | plays the first game from its original files |
| [TwinEngine](https://github.com/LBALab/twin-e) | open engine for the first game; ScummVM's comes from it |
| [scummvm-tools](https://github.com/scummvm/scummvm-tools) | `detwine` takes the entries out of the archives; it doesn't convert them |
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | shows full screens and textures of the second game |
| LBA Image Creator, LBA Screen Viewer | closed tools for sprites and screens, listed on the [LBA File Information](https://lbafileinfo.kaziq.net/index.php/Main_Page) site |
| LBArchitect | shows bricks, listed on the same site |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- The first game's original source, published by its makers: [`GRAPH_A.ASM`](https://github.com/2point21/lba1-classic/blob/f73f457317f0b75975e6009f2d0bd89c18c9e3ce/LIB386/LIB_SVGA/GRAPH_A.ASM) draws sprites and bricks
- ScummVM: [`sprite.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/twine/parser/sprite.cpp)
- LBA File Information, a wiki by players: [sprite](https://lbafileinfo.kaziq.net/index.php/Sprite_image), [raw sprite](https://lbafileinfo.kaziq.net/index.php/LBA2:Raw_sprite_image), [brick](https://lbafileinfo.kaziq.net/index.php/Brick), [font](https://lbafileinfo.kaziq.net/index.php/In-game_font), [full screen](https://lbafileinfo.kaziq.net/index.php/LBA_image), [shape](https://lbafileinfo.kaziq.net/index.php/LBA2:Shape_file), [archive](https://lbafileinfo.kaziq.net/index.php/High_quality_resource) and its [packing](https://lbafileinfo.kaziq.net/index.php/HQR_compression)

- [Game Extractor, `Viewer_HQR_HQRTEXPAL.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_HQR_HQRTEXPAL.java): the texture with a palette

## Samples

None recorded yet.

## Original software

Little Big Adventure (1994) and Little Big Adventure 2 (1997).

## Related formats

- [Little Big Adventure film (FLA)](../l/little-big-adventure-fla.md): the films of the first game

## Technical specification

All numbers are little-endian. Pixels are places in a palette of 256 colours, which is a separate entry.

### Archive (`.hqr`)

A table of 32-bit places, one for each entry; the last is the size of the file. A place of 0 is an empty entry, and two entries can share a place. Each entry has a header:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | size after unpacking |
| 4 | 4 | size in the file |
| 8 | 2 | packing: 0 none, 1 or 2 LZSS |

LZSS: a flag byte, then eight items, lowest bit first. A 1 is a plain byte. A 0 is a 16-bit number: its low 4 bits plus 1 plus the packing kind is the length, and the high 12 bits plus 1 is the distance back.

### Sprite

A table of 32-bit places, one for each frame, and one more for the end of the data. Each frame:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | width |
| 1 | 1 | height |
| 2 | 1 | x offset |
| 3 | 1 | y offset |
| 4 | | rows |

Each row starts with the number of runs in it. A run starts with a byte: the low 6 bits plus 1 are the length, the top two bits the kind.

| Top bits | Meaning |
|---|---|
| 00 | clear pixels, no data |
| 01 | that many different pixels follow |
| 10 | one byte follows, repeated |

### Brick

One frame as above, without the table.

### Raw sprite and full screen

A full screen is 640 × 480 bytes, a texture 256 × 256 bytes, both without a header. The wiki says that raw sprites aren't packed, but gives no layout.

The second game also has a texture with its own palette. The header has 44 bytes; at offset 12 is the place of the pixels, 812. The palette of 256 colours follows at 44, with red, green and blue in one byte each. Then come 256 × 512 pixels, one byte each. This rests on Game Extractor alone.

### Font

256 × 32-bit places, one for each character, then the characters:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | width |
| 1 | 1 | height |
| 2 | 1 | x offset |
| 3 | 1 | y offset |
| 4 | | rows |

A row is a count, then that many lengths, in turn clear and drawn, starting with clear. The letter has no colour of its own.

### Shape

A table of 32-bit places; the last is the size of the file. Each shape has:

1. One byte: the colour.
2. One byte: the number of points, then x and y of each point as signed 16-bit numbers.
3. One byte: the number of lines, then two bytes for each, the numbers of its two points.

## Open questions and notes

- The wiki puts a sprite's offset before its width and height, and swaps the kinds 01 and 10. The original source and ScummVM agree on the layout above.

## Sources

- <https://en.wikipedia.org/wiki/Little_Big_Adventure>
- <https://en.wikipedia.org/wiki/Little_Big_Adventure_2>
- [Game Extractor, `Viewer_HQR_HQRTEXPAL.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_HQR_HQRTEXPAL.java)
- [`GRAPH_A.ASM`](https://github.com/2point21/lba1-classic/blob/f73f457317f0b75975e6009f2d0bd89c18c9e3ce/LIB386/LIB_SVGA/GRAPH_A.ASM)
- [`sprite.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/twine/parser/sprite.cpp)
- [sprite](https://lbafileinfo.kaziq.net/index.php/Sprite_image)
- [raw sprite](https://lbafileinfo.kaziq.net/index.php/LBA2:Raw_sprite_image)
- [brick](https://lbafileinfo.kaziq.net/index.php/Brick)
- [font](https://lbafileinfo.kaziq.net/index.php/In-game_font)
- [full screen](https://lbafileinfo.kaziq.net/index.php/LBA_image)
- [shape](https://lbafileinfo.kaziq.net/index.php/LBA2:Shape_file)
- [archive](https://lbafileinfo.kaziq.net/index.php/High_quality_resource)
- [packing](https://lbafileinfo.kaziq.net/index.php/HQR_compression)
