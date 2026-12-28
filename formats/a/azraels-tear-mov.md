---
id: azraels-tear-mov
name: "MOV film (Azrael's Tear)"
also_known_as: []
kinds: ["animation"]
extensions: ["mov"]
mime_types: []
platforms: ["DOS"]
developers: ["Intelligent Games"]
first_released: "1996"
date_basis: "sourced: the game came out in August 1996"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: []
---

# MOV film (Azrael's Tear)

Films with 256 colours from the adventure game Azrael's Tear (1996). Frames are built from squares of 4 × 4 pixels that are copied from the old or the new frame. Each frame is packed with its own Huffman tree. The format has nothing to do with QuickTime, which uses the same extension.

## How to recognise it

The file starts with the bytes 90 EF 12 AB, and each frame with CF 01 99 EE.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [NihAV Game Tool](https://nihav.org/game_tool.html) | turns the film into an AVI or a series of pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2), file `src/input/decoders/azmov.rs`

## Samples

From the demo and the game:

- [`AZRAEL/INTRO.MOV`](https://archive.org/download/AzraelsTear_1020/azraeltear-cd-demo.zip/AZRAEL%2FINTRO.MOV) (195,339 bytes)
- [`AZRAEL/MINDLOGO.MOV`](https://archive.org/download/AzraelsTear_1020/azraeltear-cd-demo.zip/AZRAEL%2FMINDLOGO.MOV) (2,101,001 bytes)
- [`MOV/LIBEMPTY.MOV`](https://archive.org/download/azraels-tear/Azrael%27s%20Tear.iso/MOV%2FLIBEMPTY.MOV) (39,301 bytes)
- [`MOV/COBANI.MOV`](https://archive.org/download/azraels-tear/Azrael%27s%20Tear.iso/MOV%2FCOBANI.MOV) (1,153,242 bytes)

## Original software

- [Azrael's Tear, demo](https://archive.org/details/AzraelsTear_1020), DOS
- [Azrael's Tear](https://archive.org/details/azraels-tear), Mindscape, 1996, DOS, disc image
- [Azrael's Tear on Steam](https://store.steampowered.com/app/3014460/)

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | 0xAB12EF90 |
| 4 | 2 | number of frames |
| 6 | 2 | 12 |
| 8 | 2 | width, a multiple of 4 |
| 10 | 2 | height, a multiple of 4 |
| 12 | 18 | unknown |

From 30 on come the frames:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | 0xEE9901CF |
| 4 | 2 | unknown |
| 6 | 4 | size after unpacking |
| 10 | 4 | packed size. 0 means that the frame isn't packed |
| 14 | 2 | unknown |
| 16 | | data |

**Huffman packing.** The packed data have the size after unpacking (4 bytes), the number of the root (4 bytes), a tree of 2048 bytes, and the bits. The tree has 512 nodes of 4 bytes: the number of the next node for bit 0 and for bit 1 (2 bytes each). A number below 256 is a finished byte, and the way starts at the root again. The lowest bit of a byte comes first.

**Unpacked frame:** parts with a header of 16 bytes: 0x0123FEDC (4), kind (1), unknown (1), size of the data (4), unknown (6).

| Kind | Data |
|---|---|
| 1 | all pixels, top row first |
| 4 | squares of 4 × 4 pixels |
| 5 | palette: up to 256 colours, red, green, blue up to 63 |
| 6 | sound for one channel, 22,050 samples in a second, 8 bits without sign |
| 7 | the same sound for two channels |

**Squares** go from left to right and from top to bottom. A byte has the kinds of the next four squares, 2 bits each, the lowest bits first. The next one is read when the four are used up.

| Bits | Square |
|---|---|
| 0 | two bytes a and b. x is a − 127. If b is below 128, y is b − 63, and the square is taken from the old frame at that distance. From 128 on, y is b − 191, and it is taken from the part of the new frame that is ready |
| 1 | a byte n: this square and the n − 1 squares after it are the same as in the old frame. They use no bits of their own |
| 2 | a byte: the upper half − 7 is x, the lower half − 7 is y. The square is taken from the old frame at that distance |
| 3 | 16 pixels, row by row |

The tool shows 10 frames in a second.

## Open questions and notes

- This rests on one reader. No search for a second one was made.

## Sources

- Date: [Wikipedia, "Azrael's Tear"](https://en.wikipedia.org/wiki/Azrael%27s_Tear)
- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2)
