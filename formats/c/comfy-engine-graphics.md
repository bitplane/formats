---
id: comfy-engine-graphics
name: "Comfy pictures and animation (PICFILE.DAT, ANMFILE.DAT)"
also_known_as: ["ComfyLand graphics"]
kinds: ["animation", "game graphics, sprite or bitmap font"]
extensions: ["dat"]
mime_types: []
platforms: ["Windows"]
developers: ["Comfy Interactive Movies"]
first_released: "<=1995"
date_basis: "sourced limit: the date of the CD of ComfyLand"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "specification"]
---

# Comfy pictures and animation (PICFILE.DAT, ANMFILE.DAT)

The picture files of the Comfy programs, which had a keyboard of their own: ComfyLand, Didi and Boo, The First Step, A Purrfect Match, The Great Concert and others, and The Pink Panther's House of Numbers. Single pictures are in `PICFILE.DAT`, full-screen films in `ANMFILE.DAT` and palettes in `COLORS.DAT`.

## How to recognise it

| File | First bytes |
|---|---|
| `ANMFILE.DAT` | `CA`, or `CF` in the Pink Panther kind |
| one film in it | `AN`, or `FL` in the Pink Panther kind |
| `PICFILE.DAT` | no signature: the number of pictures in 2 bytes |
| `COLORS.DAT` | no signature: palettes of 768 bytes, one after the other |

## Versions and variants

| | First kind | Pink Panther kind |
|---|---|---|
| Marks | `CA` and `AN` | `CF` and `FL` |
| Size of a film | always 320 × 200 | given in its header |
| Head of a command | 4 bytes | 8 bytes |
| Packing of a frame | as in [DeluxePaint Animation](../d/deluxepaint-animation-anm.md) | two kinds of chunk from [FLC](../f/fli-flc.md) |

The screen is 320 × 200 pixels, and 640 × 480 in The Pink Panther's House of Numbers.

## What opens it

| Program | What it does |
|---|---|
| [ScummVM](https://www.scummvm.org/) | plays the programs |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- ScummVM: [`anim_file.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/comfy/anim_file.cpp) (films), [`actor.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/comfy/actor.cpp) and [`game.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/comfy/game.cpp) (pictures), [`palette.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/comfy/palette.cpp), [`comfy.h`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/comfy/comfy.h) (the constants)

## Samples

The [CD of ComfyLand](https://archive.org/details/comfyland) has `PICFILE.DAT` and `COLORS.DAT` in folders for Dutch, English, French and German, by its list. It was not opened for this page.

## Original software

- [ComfyLand](https://archive.org/details/comfyland) (CD, Dutch edition, 1995). It was not opened for this page.

## Related formats

None known.

## Technical specification

Numbers have the low byte first. Every pixel is one byte.

**Palettes (`COLORS.DAT`)**

768 bytes for each palette: red, green and blue for 256 colours, with values from 0 to 63. The program always makes colour 0 black and colour 255 white.

**Films (`ANMFILE.DAT`)**

The file has a header of 16 bytes: the mark, the number of films (2 bytes), and 12 bytes that the reader doesn't use. Then comes the place of each film from the start of the file, 4 bytes each.

A film starts with a header of 16 bytes too:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | mark |
| 2 | 2 | not used by the reader |
| 4 | 4 | not 0: the film has sound |
| 8 | 2 | frames in a second |
| 10 | 2 | width (Pink Panther kind) |
| 12 | 2 | height (Pink Panther kind) |
| 14 | 2 | not used by the reader |

Commands follow. The head of a command is its name (2 letters) and its size with the head: 2 bytes in the first kind. In the Pink Panther kind the size has 4 bytes, and a value of 2 bytes follows it.

| Name | Meaning |
|---|---|
| `VC` | a piece of sound |
| `BX` | the parts of the screen that change |
| `FR` | a frame; what comes before it belongs to it |
| `E!` | end of the film |

An `FR` with a size of 8 or less has no picture, and the last one stays. In the Pink Panther kind such a size can even be below 0; the next command then starts right after the head.

`BX` is a list of pairs of 2-byte numbers, the first and the last cell of a rectangle. A cell is 4 × 4 pixels. Cells are counted from 0, row by row, with 80 in a row, or 160 on the bigger screen; the last cell is part of the rectangle.

Before the first frame all pixels are 255, and that value is see-through. Each frame changes the one before.

**Frame, first kind**: commands over the whole picture, not row by row.

| First byte | Meaning |
|---|---|
| 0 | a count and a value: repeat the value |
| 1 to 0x7F | copy this many bytes |
| 0x81 to 0xFF | leave (byte - 0x80) pixels as they are |
| 0x80 | a number of 2 bytes follows, see below |

| Number | Meaning |
|---|---|
| 0 | end of the frame |
| up to 0x7FFF | leave this many pixels |
| 0x8000 to 0xBFFF | copy (number - 0x8000) bytes |
| 0xC000 and up | a value follows: repeat it (number - 0xC000) times |

**Frame, Pink Panther kind**: 4 bytes that the reader skips, then a type in 2 bytes. Types 7 and 15 are the chunks with these numbers of an [FLC](../f/fli-flc.md) file.

*Type 15* is a whole picture, row by row. Each row starts with a byte that is ignored. Then come runs until the row is full: up to 0x7F the next byte is repeated that many times, and from 0x80 on (256 - byte) bytes are copied.

*Type 7* holds changes. It starts with the number of rows that follow (2 bytes). A row starts with a number of 2 bytes. With 0xC000 set it means: go down (65536 - number) rows, and read the next number. Otherwise it is the number of pieces in the row. A piece is a byte with the pixels to leave, and a count byte: up to 0x7F that many pairs of bytes are copied, and from 0x80 on the next pair is repeated (256 - byte) times.

**Single pictures (`PICFILE.DAT`)**

After the number of pictures comes a record of 17 bytes for each:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | place in the file |
| 4 | 2 | size of the packed data |
| 6 | 2 | width |
| 8 | 2 | height |
| 10 | 2 | x of the anchor point, with a sign |
| 12 | 2 | y of the anchor point, with a sign |
| 14 | 1 | in the latest programs: 0x80 adds 65536 to the size |
| 15 | 2 | size in memory, after the program has packed it again row by row |

A picture smaller than the screen is a list of runs. They go on over the end of a row, so one run can cover several rows:

| First byte | Meaning |
|---|---|
| 0 to 0x3F | copy this many bytes |
| 0x40 to 0x7F | leave (byte - 0x40) pixels see-through; each next byte with 0x40 set adds (byte - 0x40) more |
| 0x80 to 0xBF | a value follows: repeat it (byte - 0x80) times; each next byte from 0xC0 up adds (byte - 0xC0) more |

A picture as big as the screen is packed almost the same, but nothing is see-through: 0x40 to 0x7F also repeats the value that follows, and 0xC0 and up repeats the last such value again. In both the count is in the low 6 bits.

## Open questions and notes

- This page rests on one reader, the one in ScummVM.
- The scripts and sounds of the programs are in other files, such as `COMFY.OBJ` and `MIDIFILE.DAT`.

## Sources

- Date: [ComfyLand](https://archive.org/details/comfyland)
- [`anim_file.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/comfy/anim_file.cpp), [`actor.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/comfy/actor.cpp), [`game.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/comfy/game.cpp), [`palette.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/comfy/palette.cpp)
- Names of the programs: [`detection_tables.h`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/comfy/detection_tables.h)
- [`comfy.h`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/comfy/comfy.h)
