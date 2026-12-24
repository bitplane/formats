---
id: ultima-8-shape
name: "Ultima VIII shape"
also_known_as: ["Pentagram shape", "Crusader shape", "U8 FLX shape"]
kinds: ["raster", "animation", "game graphics, sprite or bitmap font"]
extensions: ["shp", "flx", "cmp", "skf", "pal"]
mime_types: []
platforms: ["DOS"]
developers: ["Origin Systems"]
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
needs: ["date", "samples", "documentation"]
---

# Ultima VIII shape

The sprites of Ultima VIII: Pagan and, in a slightly changed form, of the Crusader games. A shape is a row of frames with 256 colours. Everything in the world, the letters and the windows of the game are shapes, packed by the hundred in files with the ending `.FLX`.

## How to recognise it

A shape has no signature. An `.FLX` file starts with a line of text, filled up with the byte `1A` to 82 bytes, and has the number of its members at 84.

## Versions and variants

| Variant | What differs |
|---|---|
| Ultima VIII | the layout below |
| pieces of the interface in Ultima VIII | the length in the list of frames is 8 lower |
| `U8SHAPES.CMP` | packed: frames can copy pixels from the frame before |
| `.SKF` | films; a frame starts with the byte 2 and has a shorter header |
| Crusader | longer numbers in the list and the frames |

## What opens it

| Program | What it does |
|---|---|
| [ScummVM](https://www.scummvm.org/) | shows the shapes while the games run |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

ScummVM's source: [`convert_shape.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/ultima/ultima8/convert/convert_shape.cpp), [`convert_shape_u8.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/ultima/ultima8/convert/u8/convert_shape_u8.cpp), [`convert_shape_crusader.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/ultima/ultima8/convert/crusader/convert_shape_crusader.cpp), [`flex_file.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/ultima/ultima8/filesys/flex_file.cpp) and [`game_data.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/ultima/ultima8/games/game_data.cpp). For the animations: [`anim_dat.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/ultima/ultima8/gfx/anim_dat.cpp) and [`anim_action.h`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/ultima/ultima8/world/actors/anim_action.h).

- [Ultima VIII internal formats](https://wiki.ultimacodex.com/wiki/Ultima_VIII_internal_formats) (not checked: the site refuses automated readers)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Ultima VI graphics](../u/ultima-6-graphics.md): a different shape format in an older game of the series

## Technical specification

All numbers are little-endian, 2 bytes long unless noted. Pixels have one byte.

### Shape

4 bytes of unknown meaning, then the number of frames. Then 6 bytes for each frame: the offset (3 bytes), a byte of unknown meaning, and the length. If the number of frames is 0, it follows from the first offset.

A frame is:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 8 | not known |
| 8 | 2 | 1 if runs are used, else 0 |
| 10 | 2 | width |
| 12 | 2 | height |
| 14 | 2 | x offset, signed |
| 16 | 2 | y offset, signed |
| 18 | 2 each | offset of each row, counted from the place where it is stored |

A row is a list of pieces: a byte with the number of clear pixels, a byte with a length, then pixels. If runs are used, the lowest bit of the length means that one pixel is repeated, and the rest of it, divided by 2, is the length. The row ends when the width is reached. If the clear pixels reach it, no length follows.

### Crusader

An entry in the list of frames has 8 bytes: the offset (3 bytes), a byte of unknown meaning, the length (4 bytes). The fields of a frame and the offsets of the rows have 4 bytes each. The 8 unknown bytes in front are there only in shapes of the world, not in pointers and windows.

### Packed shapes (CMP)

5 special bytes, 4 bytes of unknown meaning, the number of frames, then 6 bytes for each frame: an offset of 4 bytes, counted from the byte 5, and 2 of unknown meaning. The frames have no unknown bytes in front and no offsets of rows. In the pixels, a byte that is the special byte number *i* (counted from 0) copies *i* + 2 pixels from the frame before. `FF` and a length copy that many. This works from the second frame on. The pixels come from the same place, counted from the x and y offset of each frame. The length of a piece counts the bytes in the file here: 1 for a special byte, 2 for `FF` and its length. A row can also end before the width is reached: with a length of 0 or 1, or with a number of clear pixels that goes past the width. That byte is then the first of the next row.

### File (FLX)

The number of members is in 4 bytes at 84. From 128 on each has an offset and a size, 4 bytes each.

### Palette

`U8PAL.PAL` has 4 bytes in front, then 256 colours with 3 bytes of 6 bits each. The palettes of Crusader, such as `GAMEPAL.PAL`, start at once.

### Animation (`anim.dat`)

The shapes don't say how their frames make a movement. For the people and creatures this is in `anim.dat`. It starts with 2,048 offsets of 4 bytes, one for each shape, and 0 means that the shape has no animation. An offset leads to a list of actions, 64 in Ultima VIII and 256 in Crusader, again with 4 bytes each: the offset of the action, or 0. All offsets count from the start of the file.

| Offset in an action | Size | Meaning |
|---|---|---|
| 0 | 1 | number of frames |
| 1 | 1 | flags; 4 means that the action repeats |
| 2 | 1 | the low 4 bits say how often each frame is repeated; Crusader stores one more. Crusader uses 0x10 as a flag too |
| 3 | 1 | flags; 0x40 in Crusader means 16 directions |
| 4 | | the frames for the first direction, then those for the next, and so on: 8 directions, or 16 |

A frame has 6 bytes, and 8 in Crusader:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | low 8 bits of the frame number in the shape |
| 1 | 1 | upper bits of the frame number: the low 3 bits here, in Crusader the low 4; the rest are flags |
| 2 | 1 | step up or down, signed |
| 3 | 1 | sound |
| 4 | 1 | step along the direction, signed |
| 5 | 1 | flags; 2 means on the ground, 0x20 means mirrored |
| 6 | 2 | more flags, only in Crusader |

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Ultima_VIII:_Pagan> (March 1994)
- [`convert_shape.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/ultima/ultima8/convert/convert_shape.cpp)
- [`convert_shape_u8.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/ultima/ultima8/convert/u8/convert_shape_u8.cpp)
- [`convert_shape_crusader.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/ultima/ultima8/convert/crusader/convert_shape_crusader.cpp)
- [`flex_file.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/ultima/ultima8/filesys/flex_file.cpp)
- [`game_data.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/ultima/ultima8/games/game_data.cpp)
- [`anim_dat.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/ultima/ultima8/gfx/anim_dat.cpp)
- [`anim_action.h`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/ultima/ultima8/world/actors/anim_action.h)
- [Ultima VIII internal formats](https://wiki.ultimacodex.com/wiki/Ultima_VIII_internal_formats)
