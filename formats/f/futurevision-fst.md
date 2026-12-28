---
id: futurevision-fst
name: "FST film (FutureVision, Harvester)"
also_known_as: ["FST2"]
kinds: ["video"]
extensions: ["fst"]
mime_types: []
platforms: ["DOS", "Windows"]
developers: ["DigiFX Interactive"]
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

# FST film (FutureVision, Harvester)

Films with 256 colours and sound from the adventure game Harvester. Each square of 4 × 4 pixels stays as it was, has two colours or is stored plainly.

## How to recognise it

The file starts with the letters `2TSF`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [ScummVM](https://www.scummvm.org/) with its [engine for Harvester](https://github.com/scummvm/scummvm/blob/64ce4b065f92c5f1c326e9bbf7f793c559a44383/engines/harvester/fst_player.cpp) | plays the films |
| [NihAV Game Tool](https://nihav.org/game_tool.html) | turns the film into an AVI or a series of pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ScummVM: engines/harvester/fst_player.cpp](https://github.com/scummvm/scummvm/blob/64ce4b065f92c5f1c326e9bbf7f793c559a44383/engines/harvester/fst_player.cpp)
- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2), file `src/input/decoders/fv.rs`

## Samples

None recorded yet.

## Original software

- [Harvester 1.0, USA](https://archive.org/details/harvester-us-1996-dos-1.0): 1996, for DOS, images of the three discs

The files are not visible in the file lists.

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `2TSF` |
| 4 | 4 | width |
| 8 | 4 | height |
| 12 | 4 | size of the largest frame |
| 16 | 4 | number of frames |
| 20 | 4 | frames in a second |
| 24 | 4 | samples in a second, 0 without sound |
| 28 | 2 | bits of a sample, 16 or 8 |
| 30 | 2 | unknown |
| 32 | | for each frame the size of its picture (4) and of its sound (2) |

After the table come the frames: picture, then sound.

**Picture:**

1. number of bits (2)
2. the bits, highest bit of a byte first. They fill (number of bits >> 3) + 1 bytes, so there is one byte too many if the number can be divided by 8
3. palette, if the first bit is 1: 256 colours, red, green, blue from 0 to 63
4. data of the squares

The squares go row by row from the top left. For each one the next bits say:

| Bits | Meaning |
|---|---|
| 0 | the square stays as it was |
| 10 | 16 plain pixels, row by row |
| 11 | colour A (1), colour B (1), pattern (2). The highest bit of the pattern belongs to the top left pixel, then row by row. 0 is A, 1 is B |

The last row of squares isn't stored. The lowest 4 rows of the picture stay as they are.

**Sound:** one channel, 16 bits with sign, or 8 bits without sign.

## Open questions and notes

- Some frames end before all squares are done. ScummVM leaves the missing squares as they were.
- In some films the first frame has the sound of several frames. ScummVM then leaves out the sound of as many frames at the end.
- NihAV Game Tool also reads the game's sound files, which start with `FCMP`.

## Sources

- Date: <https://en.wikipedia.org/wiki/Harvester_(video_game)>
- [ScummVM: engines/harvester/fst_player.cpp](https://github.com/scummvm/scummvm/blob/64ce4b065f92c5f1c326e9bbf7f793c559a44383/engines/harvester/fst_player.cpp)
- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2)
