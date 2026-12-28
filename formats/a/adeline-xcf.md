---
id: adeline-xcf
name: "XCF film (Adeline)"
also_known_as: ["ACF", "Time Commando film"]
kinds: ["animation"]
extensions: ["acf"]
mime_types: []
platforms: ["DOS", "Windows"]
developers: ["Adeline Software"]
first_released: "<=1996"
date_basis: "sourced limit: the year of Time Commando"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date"]
---

# XCF film (Adeline)

Films with 256 colours from the game Time Commando (1996). They are used for the films between the levels and also for the moving backgrounds of the levels. Each frame is a grid of squares of 8 × 8 pixels, and each square is stored in one of 64 ways. The maker's own decoder is public, in the source of the later game Little Big Adventure 2.

## How to recognise it

A film starts with the 8 letters `FrameLen`. The words `XCF File Format` and `Adeline Software` can be found in it.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [NihAV Game Tool](https://nihav.org/game_tool.html) | turns the film into an AVI or a series of pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [The maker's decoder, DEC_XCF.CPP](https://github.com/LBALab/lba2-classic-community/blob/d8b6275c8e65b5aa69890824104bb125059a601e/SOURCES/DEC_XCF.CPP) in the source of Little Big Adventure 2. It is assembler inside a comment
- [Time Commando and the Adeline libraries](https://github.com/LBALab/lba2-classic-community/blob/d8b6275c8e65b5aa69890824104bb125059a601e/docs/TIME_COMMANDO.md), names of the chunks and the 64 kinds of squares
- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2), file `src/input/decoders/acf.rs`

## Samples

- [Time Commando, demo](https://archive.org/details/TIMECO): `TIMECO.zip` has films with the ending `.ACF`, such as `TIMECO/SEQUENCE/ACTIVISI.ACF` and `TIMECO/STAGE00/RUN0/DEMO.ACF`

## Original software

- [Time Commando, demo](https://archive.org/details/TIMECO), Adeline, 1996, for DOS
- [Time Commando, in Spanish and Portuguese](https://archive.org/details/TIMECOMM-ES-PT-EN), the whole game

None of them was opened for this page.

## Related formats

None known.

## Technical specification

Numbers have the low byte first. The file is a list of chunks. Each has a name of 8 letters, filled up with spaces, the size of the data (4 bytes) and the data.

| Name | Data |
|---|---|
| `FrameLen` | number of frames, size of the biggest frame, one byte with the duration of each frame |
| `Format` | the values below |
| `Palette` | 256 colours, red, green, blue up to 255. It can come before `Format` |
| `KeyFrame` | a frame that needs no other |
| `DltFrame` | a frame that builds on the one before |
| `SoundBuf`, `SoundFrm` | samples of 8 bits without sign. The first is sound in advance |
| `SoundEnd` | end of the sound |
| `Camera` | 32 bytes: place, target, roll and angle of view of the camera for the 3D figures |
| `Recouvre` | region where the 3D figures are drawn |
| `NulChunk` | filling |
| `End` | end of the film |

`Format` has numbers of 4 bytes: size of this list, width, height, size of a frame, size of a key frame, distance of key frames, frames in a second, samples in a second, kind of sample, flags of the samples, and the packer (0 = ACF, 1 = XCF). The Rust reader takes the kind of sample as the number of channels. When there is no sound, the list may end after the frames in a second.

**Frame.** Key frames and other frames are built in the same way:

1. where part B starts, counted from the start of the frame (4 bytes)
2. 6 bits for each square, from left to right and from top to bottom, the lowest bits of a byte first
3. part A up to the start of part B
4. part B

A and B are read side by side. In the table, "A 4" means the next 4 bytes of part A. Old frame means the frame before.

| Kind | Square |
|---|---|
| 0 | A 64: all pixels |
| 1–4 | the same place in the old frame |
| 5–8 | B 1: short shift. The low half of the byte is x, the high half y, both from −8 to 7. The square is taken from the old frame at its own place + 4 + x and + 4 + y |
| 9–12 | B 2: place in the old frame, counted from its first pixel |
| 13–16 | A 4: a short shift for each quarter of 4 × 4, here with + 2 instead of + 4 |
| 17–20 | A 8: a place in the old frame (2 bytes) for each quarter |
| 21–24 | B 1: one colour |
| 25–28 | A 4: one colour for each quarter |
| 29 | B 2: 2 colours. A 8: 1 bit for each pixel |
| 30 | A 4: 4 colours. A 16: 2 bits for each pixel |
| 31 | B 8: 8 colours. A 24: 3 bits for each pixel |
| 32 | B 16: 16 colours. A 32: 4 bits for each pixel |
| 33 | for each quarter A 2: 1 bit for each pixel, then A 2: 2 colours |
| 34 | for each quarter A 4: 2 bits for each pixel, then A 4: 4 colours |
| 35 | for each quarter B 8: 8 colours, and A 6: 3 bits for each pixel |
| 36 | A 4: 32 bits. Then for each quarter A 4: 4 colours. See below |
| 37 | B 1: main colour. For each row A 1: a bit of 1 means that the pixel has a colour of its own, the next byte of B |
| 38 | B 1: first colour. A 32: 4 bits for each pixel, which are added to it |
| 39 | B 1: two banks. A 40: 5 bits for each pixel. The lower 4 are the lower half of the colour. The upper half is the upper half of the B byte if the fifth bit is 1, and its lower half if it is 0 |
| 40–43 | A 8: 1 bit for each pixel. 1 takes the next colour from B, 0 repeats the last one (at the start 0) |
| 44–47 | the same, but B is read in halves. The low half of the first byte is the upper half of all colours. Then come the lower halves: the high half of the first byte, the low half of the second, the high half of the second and so on |
| 48–51 | B 2: a number with sign. The square is taken from the old frame at its own place + 4 pixels + 4 rows + this number of pixels |
| 52–55 | B 2: x and y, one byte each, with sign, for a shift as in 5–8 |
| 56–59 | A 8: as 48–51 for each quarter, with 2 instead of 4 |
| 60–63 | A 8: as 52–55 for each quarter, with 2 instead of 4 |

Quarters come in the order top left, top right, bottom left, bottom right. Bits for pixels go row by row, the lowest bit first.

**Corrections.** The kinds 1–28 and 48–63 stand in groups of four. The first of a group is the plain form. The others change some pixels afterwards:

- second: B 3 and A 4: four places of 6 bits, lowest bits first, and four colours. The low 3 bits of a place are x, the others y
- third: the same twice
- fourth: A 8: 1 bit for each pixel. 1 takes a new colour from B

**Kind 36.** In each quarter some pixels have a fixed colour and eight have a choice of two. For these one bit is taken from the 32 bits, lowest first: 0 is the first colour given, 1 the second.

| | | | |
|---|---|---|---|
| 0 or 1 | 0 | 0 | 0 or 3 |
| 1 | 0 or 1 | 0 or 3 | 3 |
| 1 | 1 or 2 | 2 or 3 | 3 |
| 1 or 2 | 2 | 2 | 2 or 3 |

**Order of the pixels in 40–47.** In 40 and 44 they go row by row, in 41 and 45 column by column, in 42 and 46 in a zigzag, in 43 and 47 in the same zigzag with left and right swapped. The zigzag starts at the top left with (x, y) = (0,0), (1,0), (0,1), (0,2), (1,1), (2,0), (3,0) and goes on along the diagonals. After (0,7) it goes on with (1,7), (2,6), (3,5), (4,4), (5,3), (6,2), (7,1), (7,2) and ends at (7,7).

## Open questions and notes

- The maker's decoder has a fixed width of 320 pixels. The Rust reader takes other widths that are a multiple of 64.
- The two decoders were compared and agree.
- Little Big Adventure 2 still has the decoder in its source but plays Smacker films. The films of the first Little Big Adventure are in [another format](../l/little-big-adventure-fla.md).

## Sources

- Date: <https://en.wikipedia.org/wiki/Time_Commando>
- [The maker's decoder, DEC_XCF.CPP](https://github.com/LBALab/lba2-classic-community/blob/d8b6275c8e65b5aa69890824104bb125059a601e/SOURCES/DEC_XCF.CPP)
- [Time Commando and the Adeline libraries](https://github.com/LBALab/lba2-classic-community/blob/d8b6275c8e65b5aa69890824104bb125059a601e/docs/TIME_COMMANDO.md)
- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2)
