---
id: mappy-fmp
name: "Mappy tile map (FMP)"
also_known_as: ["FMP", "FMAP", "Mappy map"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["fmp"]
mime_types: []
platforms: ["DOS", "Windows"]
developers: ["Robin Burrows"]
first_released: "~1997"
date_basis: "the maker's FAQ: he began with DJGPP and Allegro in 1997"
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

# Mappy tile map (FMP)

Maps of Mappy, an editor by Robin Burrows for the levels of 2D games. A file holds the tile pictures, the palette and up to eight layers of map.

## How to recognise it

`FORM` at the start, then 4 bytes of size, then `FMAP` at byte 8.

## Versions and variants

The type byte in the `MPHD` block tells them apart:

| Type | Version | Difference |
|---|---|---|
| 0 | FMP 0.5 | tiles are named by byte offsets; at most 1024 block structures |
| 1 | FMP 1.0 | tiles are named by plain numbers; at most 30000 |
| 2 | | as 1, with run-length packed layers |
| 3 | | as 1, with packed layers that can also copy earlier cells |

## What opens it

| Program | What it does |
|---|---|
| [Mappy](https://www.tilemap.co.uk/mappy.php) | the editor itself, for Windows |
| [Tiled](https://github.com/mapeditor/tiled/blob/16425af0e532cfdc64b067a6e05ffbcbe035cd45/src/plugins/python/scripts/mappy.py) | map editor for current systems, through a Python plug-in |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Mappy FAQ](https://www.tilemap.co.uk/mpyfaq.html): the maker on how the format works and on its limits
- [MappyMap.cpp](https://github.com/cdoty/SuperPlay/blob/1d5aa0797c5bb0513a03bf84695ddce86a5fc0d9/Tools/MappyConvert/MappyMap.cpp) and [MappyMap.h](https://github.com/cdoty/SuperPlay/blob/1d5aa0797c5bb0513a03bf84695ddce86a5fc0d9/Tools/MappyConvert/MappyMap.h): the maker's own playback code, changed by the author of SuperPlay
- [mappy.py](https://github.com/mapeditor/tiled/blob/16425af0e532cfdc64b067a6e05ffbcbe035cd45/src/plugins/python/scripts/mappy.py) and [mappy_types.py](https://github.com/mapeditor/tiled/blob/16425af0e532cfdc64b067a6e05ffbcbe035cd45/src/plugins/python/scripts/lib/mappy_types.py), Tiled's plug-in
- [mappy.rb](https://github.com/matozoid/rudl/blob/f9d1f3af5b468619347615b832b6d5b3720d2624/utility/mappy.rb), a reader in Ruby with a list of the blocks
- [map.c](https://github.com/thentenaar/nesasm/blob/5dfb085faa0e05bfe05fff54d33b8f64dfcc7448/source/map.c) of the assembler NESASM, which reads only the map layer

## Samples

None recorded yet.

## Original software

- Mappy, for DOS and Windows

## Related formats

- [ILBM](../i/ilbm.md): a picture format built from the same kind of named blocks (IFF). The maker says that Mappy grew out of his map editor for the Amiga, which may explain the likeness

## Technical specification

The size after `FORM` is the file size less 8, the high byte first. Then follow blocks: a name of 4 letters, a size (4, the high byte first; always even) and the data. The numbers inside the blocks follow the byte order given in `MPHD`.

| Name | Content |
|---|---|
| `ATHR` | up to 4 lines on the author, each ended by a zero byte |
| `MPHD` | header, see below |
| `EDHD` | settings of the editor |
| `CMAP` | palette: red, green, blue for each colour |
| `BKDT` | block structures, see below |
| `ANDT` | animations |
| `BGFX` | the tile pictures |
| `BODY` | the map |
| `LYR1` to `LYR7` | further map layers |

**`MPHD`:**

| Offset | Size | Content |
|---|---|---|
| 0 | 1 + 1 | version, high and low part |
| 2 | 1 | 1: numbers have the low byte first; 0: the high byte |
| 3 | 1 | type, 0 to 3 |
| 4 | 2 + 2 | width and height of the map in blocks |
| 8 | 4 | not used |
| 12 | 2 + 2 | width and height of a block in pixels |
| 16 | 2 | bits per pixel: 8, 15, 16, 24 or 32 |
| 18 | 2 | size of a block structure, 32 |
| 20 | 2 | number of block structures |
| 22 | 2 | number of tile pictures |
| 24 | 4 | transparent colour: its index, then red, green, blue |
| 28 | 4 × 2 | gap across and down, stagger across and down, for blocks that aren't rectangles |
| 36 | 2 | click mask |

Older files have a shorter block, without the last lines.

**`BGFX`:** the tile pictures one after the other, each from the top row down, not packed. With 8 bits a byte is a palette index. With 15 and 16 bits a pixel is a number with the high byte first, red in the top bits (5-5-5 or 5-6-5). With 24 bits the order is red, green, blue, and with 32 bits alpha, red, green, blue.

**`BKDT`:** a block of the map can be built from four tile pictures. Each structure has 32 bytes:

| Offset | Size | Content |
|---|---|---|
| 0 | 4 × 4 | background and three foreground pictures. Type 0: byte offset in `BGFX`; else the number of the picture |
| 16 | 4 + 4 | free for the game |
| 24 | 2 + 2 | free for the game |
| 28 | 3 | free for the game |
| 31 | 1 | bits 0 to 3: collision at top left, top right, bottom left, bottom right; bit 4: trigger |

**`BODY` and `LYR1` to `LYR7`:** one signed number of 2 bytes for each cell, row by row. In type 1 it is the number of a block structure, or if below zero the number of an animation, counted from the end. In type 0 the number is 32 times the structure, or −16 times the animation.

In type 2 each row is a chain of counts of 2 bytes. After a count above zero follow as many cells; after a count below zero follows one cell, which is repeated. Type 3 differs in the second case: the number after the count is a distance, counted in cells from the present place, and the cells are copied from there.

**`ANDT`:** records of 16 bytes, read from the end of the block backwards, until one has the type −1. A record holds the type, delay, counter and a free byte, then the current, first and last place (4 bytes each) in the list of block structures at the start of the block. Types: 0 none, 1 loop forwards, 2 loop backwards, 3 once, 4 once and stay at the end, 5 to and fro from the start, 6 to and fro from the end. In type 0 the three places are byte offsets counted back from the end of the first list, and the list itself holds offsets in `BKDT`.

## Open questions and notes

- An `AGFX` block holds the tile pictures once more with 8 bits, for maps with more colours. A `NOVC` block holds a short text of the playback code.
- Tiled's plug-in doesn't know the packed types 2 and 3.

## Sources

- Date: [Mappy FAQ](https://www.tilemap.co.uk/mpyfaq.html)
- [MappyMap.cpp](https://github.com/cdoty/SuperPlay/blob/1d5aa0797c5bb0513a03bf84695ddce86a5fc0d9/Tools/MappyConvert/MappyMap.cpp)
- [MappyMap.h](https://github.com/cdoty/SuperPlay/blob/1d5aa0797c5bb0513a03bf84695ddce86a5fc0d9/Tools/MappyConvert/MappyMap.h)
- [mappy.py](https://github.com/mapeditor/tiled/blob/16425af0e532cfdc64b067a6e05ffbcbe035cd45/src/plugins/python/scripts/mappy.py)
- [mappy_types.py](https://github.com/mapeditor/tiled/blob/16425af0e532cfdc64b067a6e05ffbcbe035cd45/src/plugins/python/scripts/lib/mappy_types.py)
- [mappy.rb](https://github.com/matozoid/rudl/blob/f9d1f3af5b468619347615b832b6d5b3720d2624/utility/mappy.rb)
- [map.c](https://github.com/thentenaar/nesasm/blob/5dfb085faa0e05bfe05fff54d33b8f64dfcc7448/source/map.c)
