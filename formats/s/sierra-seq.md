---
id: sierra-seq
name: "Sierra SEQ film"
also_known_as: ["SCI SEQ"]
kinds: ["animation", "video"]
extensions: ["seq"]
mime_types: []
platforms: ["DOS"]
developers: ["Sierra On-Line"]
first_released: "<=1992"
date_basis: "sourced limit: the year of King's Quest VI"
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

# Sierra SEQ film

A film without sound in the DOS versions of two adventure games by Sierra: King's Quest VI (1992) and Gabriel Knight: Sins of the Fathers. It has 320 × 200 pixels and 256 colours. Each frame changes a part of the one before.

## How to recognise it

There is no signature. The place of the data of the first frame, 24 bytes after its header begins, must lie inside the file.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [ScummVM](https://www.scummvm.org/) | plays the films in the games |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- ScummVM, [`seq_decoder.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/sci/video/seq_decoder.cpp)

## Samples

- `1.SEQ`, `BLOOD.SEQ`, `INTRO.SEQ`, `MORPH.SEQ` and five more in `gkdemo.zip` of the [Gabriel Knight demo](https://archive.org/details/GabrielKnightSinsoftheFathers_1020), dated May and June 1993

## Original software

- [Gabriel Knight: Sins of the Fathers, demo](https://archive.org/details/GabrielKnightSinsoftheFathers_1020), DOS, 1993
- [Gabriel Knight: Sins of the Fathers](https://archive.org/details/Gabriel_Knight_Sins_of_the_Father_SierraOriginals_Sierra_On-Line_1996), 1996, the SierraOriginals edition
- [King's Quest VI](https://archive.org/details/kq6_1992), DOS, 1992

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

The file starts with the number of frames (2 bytes) and the size of the palette part (4 bytes). The palette part follows at 6:

| Offset in this part | Size | Meaning |
|---|---|---|
| 25 | 2 | first colour |
| 29 | 2 | number of colours |
| 32 | 1 | 0 = 4 bytes for a colour, 1 = 3 bytes |
| 37 | | the colours: red, green and blue. With 4 bytes, there is a byte in front that isn't used |

The first frame header follows the palette part. Each later one follows the data of the frame before.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | width |
| 2 | 2 | height |
| 4 | 2 | left |
| 6 | 2 | top |
| 8 | 1 | clear colour |
| 9 | 1 | 0 = whole, 1 = packed |
| 10 | 2 | not known |
| 12 | 2 | size of the data |
| 14 | 2 | not known |
| 16 | 2 | size of the commands |
| 18 | 6 | not known |
| 24 | 4 | place of the data in the file |

A whole frame is width × height pixels, one byte each. A packed frame has the commands first and all the pixels after them. The drawing begins at the left edge of the top row.

| Command | Meaning |
|---|---|
| 0xC0 | go to the start of the next row |
| 0xC1-0xFF | skip (command and 0x3F) pixels |
| 0x80 | copy pixels to the end of the row, and go to the next |
| 0x81-0xBF | copy (command and 0x3F) pixels |
| 0x10-0x17 | skip so many pixels |
| 0x18-0x1F | copy so many pixels |
| 0x30-0x37 | copy so many whole rows; 0 means all that are left |
| 0x38-0x3F | skip so many whole rows; 0 means all that are left |

The last four have a second byte. The number is (command and 7) × 256 + this byte. The other commands aren't known. Rows are as wide as the frame, not as the screen.

The time for a frame isn't in the file. The game gives it when it starts the film.

## Open questions and notes

- This page rests on one reader, the one in ScummVM. It reads the clear colour but doesn't use it.

## Sources

- Date: <https://en.wikipedia.org/wiki/King%27s_Quest_VI>
- [`seq_decoder.h`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/sci/video/seq_decoder.h), for the games
- [`seq_decoder.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/sci/video/seq_decoder.cpp)
