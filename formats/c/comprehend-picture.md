---
id: comprehend-picture
name: "Comprehend picture file"
also_known_as: ["Polarware picture", "Penguin Software adventure picture"]
kinds: ["vector", "game graphics, sprite or bitmap font"]
extensions: ["ms1"]
mime_types: []
platforms: ["DOS"]
developers: ["Penguin Software", "Polarware"]
first_released: "<=1985"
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

# Comprehend picture file

The room and object pictures of the adventure games Penguin Software, later named Polarware, made with its Comprehend system: Transylvania, The Crimson Crown, Oo-Topos and Talisman. A picture is a list of drawing steps with lines, boxes, circles, brushes and fills. A file holds sixteen of them.

## How to recognise it

The files are named with two letters: `RA`, `RB`, `RC` for rooms and `OA`, `OB`, `OC` for objects. The first games add the ending `.MS1`. Those start with `00 10`. Files of the later games start straight with the list of offsets and have no signature.

## Versions and variants

| Variant | What differs |
|---|---|
| Transylvania, The Crimson Crown | starts with `00 10`; offsets count from byte 4 |
| Oo-Topos, Talisman | starts with the offsets, which count from the start of the file |
| title pictures (`trtitle.ms1`, `cctitle.ms1`) | one picture, from byte 4 |

## What opens it

| Program | What it does |
|---|---|
| [ScummVM](https://www.scummvm.org/) | draws the pictures while a game runs |
| [Re-Comprehend](https://github.com/RyanMallon/recomprehend) | an open rebuild of the engine for the DOS games. It draws the pictures too |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- ScummVM: [`pics.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/glk/comprehend/pics.cpp), [`draw_surface.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/glk/comprehend/draw_surface.cpp) and [`charset.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/glk/comprehend/charset.cpp)
- Re-Comprehend: [`image_data.c`](https://github.com/RyanMallon/recomprehend/blob/6cee72636a29b8d0a8a57ad2ef60281ca73b3597/image_data.c) and [`graphics.c`](https://github.com/RyanMallon/recomprehend/blob/6cee72636a29b8d0a8a57ad2ef60281ca73b3597/graphics.c)
- [Comprehend](https://wiki.scummvm.org/index.php/Comprehend) in the ScummVM wiki: the games

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [The Graphics Magician Picture Painter](../t/the-graphics-magician-picture-painter.md): a drawing program of the same publisher. The high 4 bits of a command mean much the same there

## Technical specification

Numbers of two bytes are little-endian. The file holds 16 offsets of 2 bytes, at the place shown above. Each points to a picture.

A step is a byte. The high 4 bits are the command and the low 4 bits a parameter. A point is an x byte and a y byte. Bit 0 of the parameter moves x to the right half of the screen: ScummVM adds 256, Re-Comprehend 255.

| Command | Follows | Meaning |
|---|---|---|
| 0 | | end |
| 1 | point | place for text |
| 2 | | pen colour from the parameter: 0 black, 1 dark green, 2 green, 3 white, 4 black, 5 cyan, 6 magenta, 7 red |
| 3 | 1 byte | draw a character |
| 4 | | brush from the parameter: 0 one pixel, 1 box, 2–5 circles from small to large, 6 a shape like an "A", 7 spray |
| 5 | 1 byte | draw a character in outline |
| 6 | 1 byte | fill colour, a number in a table of the program |
| 7 | | end |
| 8 | point | move the pen |
| 9 | point | box from the pen to the point; the pen stays |
| A | point | line from the pen to the point, which is the new place of the pen |
| B | 1 byte | circle around the pen, with this radius |
| C | point | draw the brush |
| D | 1 byte | wait |
| E | point | flood fill. ScummVM replaces white, Re-Comprehend the colour at the point |
| F | 1 byte | start again; ScummVM passes over it |

The drawing area in ScummVM is 280 × 160. Rooms are drawn on white with a black pen. Fill colours are partly dither patterns in the original, kept in the program and not in the file.

Letters come from `charset.gda`: two bytes `00 11`, two more bytes, then 96 characters of 8 bytes each from code 32 on. The lowest bit is the left pixel. In Talisman they are inside `novel.exe`.

## Open questions and notes

- Re-Comprehend does not know the meaning of commands B, D and F.
- Brush 8 occurs in Oo-Topos. Its shape is not known.

## Sources

- Date: <https://en.wikipedia.org/wiki/Transylvania_%28video_game%29> (the version for DOS came out in 1985, the first for the Apple II in 1982)
- [`pics.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/glk/comprehend/pics.cpp)
- [`draw_surface.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/glk/comprehend/draw_surface.cpp)
- [`charset.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/glk/comprehend/charset.cpp)
- [`image_data.c`](https://github.com/RyanMallon/recomprehend/blob/6cee72636a29b8d0a8a57ad2ef60281ca73b3597/image_data.c)
- [`graphics.c`](https://github.com/RyanMallon/recomprehend/blob/6cee72636a29b8d0a8a57ad2ef60281ca73b3597/graphics.c)
- [Comprehend](https://wiki.scummvm.org/index.php/Comprehend)
