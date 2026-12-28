---
id: sierra-agi-picture
name: "Sierra AGI picture"
also_known_as: ["AGI PICTURE resource", "PIC resource"]
kinds: ["vector", "game graphics, sprite or bitmap font"]
extensions: ["agp"]
mime_types: []
platforms: ["DOS", "Apple II", "Amiga", "Atari ST", "Classic Mac OS", "TRS-80 Color Computer"]
developers: ["Sierra On-Line"]
first_released: ">=1984"
date_basis: "sourced limit: the year of the first version of the program"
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

# Sierra AGI picture

The background pictures of the adventure games that Sierra On-Line made with its Adventure Game Interpreter, such as Space Quest and later King's Quest games. A picture is a list of drawing commands: lines, fills and brush strokes. It draws on two screens at once. One is what the player sees. The other holds priorities, which say what is in front of what and where one can walk.

## How to recognise it

A picture has no signature. It begins with a command byte from `F0` up and ends with `FF`. In a game the pictures are packed together in files named `VOL.0`, `VOL.1` and so on. Each entry in those starts with the bytes `12 34`, and the file `PICDIR` lists where the pictures are. Tools save single pictures as `PICTURE.001` or with the ending `.agp`.

## Versions and variants

| Variant | What differs |
|---|---|
| version 2 | the commands below, with a byte for each colour |
| version 3 | in some pictures the colour of `F0` and `F2` takes only 4 bits, and all that follows shifts by half a byte |
| AGI256 | made by fans: 160 × 168 plain bytes, one for each pixel, with no commands |

The self-starting King's Quest uses older commands, on the page [Sierra GAL picture](../s/sierra-gal-picture.md).

## What opens it

| Program | What it does |
|---|---|
| [ScummVM](https://www.scummvm.org/) | draws the pictures while a game runs |
| [Qt AGI Studio](https://github.com/Deledrius/agistudio) | views and edits pictures |
| [WinAGI](https://github.com/AGKorson/WinAGI-GDS) | views and edits pictures, and saves them as `.agp` |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [AGI specifications: PICTURE resources](https://wiki.scummvm.org/index.php/AGI/Specifications/Pic), by Lance Ewing and Claudio Matsuoka, last updated in 1999: all commands, the brush shapes and patterns, and how to draw lines and fills
- ScummVM: [`picture.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/agi/picture.cpp), [`loader_v2.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/agi/loader_v2.cpp), [`loader_v3.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/agi/loader_v3.cpp) and [`lzw.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/agi/lzw.cpp)
- Qt AGI Studio: [`picture.cpp`](https://github.com/Deledrius/agistudio/blob/c9beb81f48358a72d4a86154362ab241feaec507/src/picture.cpp)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Sierra AGI view](../s/sierra-agi-view.md): the sprites of the same games
- [Sierra GAL picture](../s/sierra-gal-picture.md), [Winnie the Pooh and Mickey's Space Adventure picture](../w/winnie-the-pooh-picture.md) and [Troll's Tale picture](../t/trolls-tale-picture.md): older relatives

## Technical specification

The drawing area is 160 × 168. Each pixel is shown two screen pixels wide. The visible screen starts white (15), the priority screen starts at 4. Colours are the 16 of an EGA card.

A command is a byte from `F0` up. Its parameters are bytes below `F0`, and go on until the next command. A point is an x byte and a y byte.

| Command | Meaning |
|---|---|
| `F0` | set the colour (one byte) and turn drawing on the visible screen on |
| `F1` | turn it off |
| `F2` | set the priority (one byte) and turn drawing on the priority screen on |
| `F3` | turn it off |
| `F4` | corners: a first point, then y, x, y, x … in turn, each joined by an upright or level line |
| `F5` | the same, starting with x |
| `F6` | lines from point to point |
| `F7` | short lines: a first point, then one byte for each step. The high 4 bits are the step in x, the low 4 bits in y; the top bit of each half is the sign |
| `F8` | flood fill from each point |
| `F9` | set the brush (one byte) |
| `FA` | brush strokes at each point |
| `FF` | end |

A fill on the visible screen spreads over white (15). When only the priority screen is on, it spreads over priority 4. When both are on, ScummVM goes by the visible screen alone. The specification says that the priority screen then has to be 4 as well.

The brush byte: bits 0–2 are the size, bit 4 set means a rectangle and clear a circle, bit 5 means a spray. With a spray, every point in `FA` has one more byte in front, the number of the pattern. A brush of size *n* is *n* + 1 pixels wide and 2*n* + 1 high.

Because fills stop at lines, a reader has to round its lines just as Sierra's program does. A single wrong pixel lets a fill escape. The specification gives a routine; ScummVM uses another one with the same purpose.

### Storage in the game

An entry in `PICDIR` is 3 bytes: 4 bits for the number of the volume and 20 bits for the offset in it, high bits first. In the volume:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | `12 34` |
| 2 | 1 | number of the volume; in version 3 the top bit marks a picture with 4-bit colours |
| 3 | 2 | length, low byte first |
| 5 | 2 | packed length, only in version 3 |

In version 3 all directories are in one file whose name ends in `dir`, behind four 2-byte offsets. If the two lengths differ and the top bit is clear, the data is packed with LZW: codes of 9 to 11 bits, low bits first, 256 starts again and 257 ends.

## Open questions and notes

- The specification says the pattern number's lowest bit has no effect. It lists 120 patterns that can be used.

## Sources

- Date: <https://en.wikipedia.org/wiki/Adventure_Game_Interpreter> (the engine began in 1984; when the commands got this form is not said)
- [AGI specifications: PICTURE resources](https://wiki.scummvm.org/index.php/AGI/Specifications/Pic)
- [`picture.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/agi/picture.cpp)
- [`loader_v2.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/agi/loader_v2.cpp)
- [`loader_v3.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/agi/loader_v3.cpp)
- [`lzw.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/agi/lzw.cpp)
- [`picture.cpp`](https://github.com/Deledrius/agistudio/blob/c9beb81f48358a72d4a86154362ab241feaec507/src/picture.cpp)
