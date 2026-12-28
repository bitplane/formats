---
id: under-a-killing-moon-ptf
name: "PTF film (Under a Killing Moon)"
also_known_as: []
kinds: ["animation"]
extensions: ["ptf", "ap"]
mime_types: []
platforms: ["DOS"]
developers: ["Access Software"]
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
needs: []
---

# PTF film (Under a Killing Moon)

Films of the adventure game Under a Killing Moon. The file is a relative of FLC with a head of its own and a different packing, in which each row of blocks is drawn in up to four passes. They lie without names in files with the ending `.ap`.

## How to recognise it

The letters `.PTF` stand at offset 4, and 0x100 follows at offset 8.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [NihAV Game Tool](https://nihav.org/game_tool.html) | takes the films out of the AP file and converts pictures and sound |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2), files `src/input/decoders/fli.rs`, function `open_ptf`, and `src/input/archives/ap.rs`: a reader

## Samples

- [Under a Killing Moon, demo](https://archive.org/details/UnderKillingMoon): `.AP` files in the folder `MOONDEMO`, such as `HELP.AP` (32,851 bytes) and `GRAPHICS.AP` (420,560). Which of them hold films was not checked
- [Under a Killing Moon](https://archive.org/details/Under_a_Killing_Moon_1994_U.S._Gold), disc 1: `C18VID.AP` (68,419,062 bytes) in the folder `MASTERTX/CHAP01`

## Original software

- [Under a Killing Moon, demo](https://archive.org/details/UnderKillingMoon), Access Software, 1994, DOS
- [Under a Killing Moon](https://archive.org/details/Under_a_Killing_Moon_1994_U.S._Gold), Access Software, 1994, DOS, images of the 4 CDs

## Related formats

- [FLI / FLC (Autodesk Animator)](../f/fli-flc.md) describes the other kind of frame.
- [H2O film (The Pandora Directive)](../p/pandora-directive-h2o.md) is the film format of the next game of the series.

## Technical specification

Numbers have the low byte first.

**AP file.** A count (2 bytes) and so many offsets (4 bytes each), which rise. Each file goes from one offset to the next. So the last offset is the end of the last file.

**Head of a film:**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | size of the film |
| 4 | 4 | `.PTF` |
| 8 | 2 | 0x100 |
| 10 | 2 | number of frames |
| 12 | 2 | width |
| 14 | 2 | height |
| 16 | 2 | bits of a pixel |
| 18 | 2 | flags |
| 20 | 44 | unknown |

Width, height and bits can all be 0 for a file with sound only. From 64 on the parts follow, each with a size (4 bytes), a kind (2 bytes) and data:

| Kind | Size counts | Data |
|---|---|---|
| 0x0B1C | the data only | frame |
| 0x5657 | the data only | sound, 16 bits with a sign, one channel, 22,050 samples in a second. The first part starts with a WAV head of 44 bytes |
| 0xF1FA | also the 6 bytes of the head | frame as in [FLI / FLC (Autodesk Animator)](../f/fli-flc.md) |

If the size of a frame 0x0B1C is a **negative** number, 768 bytes of palette (red, green, blue up to 63) stand in front. They aren't counted: the data are 768 − size bytes long in all. With a size of 0 nothing changes.

**Frame 0x0B1C.** The picture is cut into blocks of 4 × 4 pixels. For each row of blocks, from the top, there is a byte with flags. For each flag that is set a pass follows, in this order:

| Flag | Blocks of this pass |
|---|---|
| 1 | one colour for the whole block |
| 2 | two colours, then 16 bits (2 bytes) |
| 4 | 16 pixels, row by row |
| 8 | 16 bits (2 bytes), then two colours for each of the four rows |

The 16 bits go row by row from the top left pixel on, beginning with the lowest. 0 is the first colour, 1 the second.

*Pass.* It starts with a number n of 2 bytes with a sign. It counts groups of blocks that are skipped and drawn in turn. If n is above 0, the pass starts with drawing, otherwise with skipping. So there are (|n| + 1) / 2 steps, rounded down. Each has the number of blocks to skip (1 byte) and the number of blocks to draw (1 byte) with their data. If n is above 0, the first step has no number to skip. The next skip counts from the last block drawn. Blocks that no pass draws stay as they were.

The tool shows 10 frames in a second.

## Open questions and notes

- For a frame of the kind 0xF1FA with 17 bytes in all the tool skips a byte before the first piece. The reason isn't told.
- This rests on one reader. No search for a second one was made.

## Sources

- Date: <https://en.wikipedia.org/wiki/Under_a_Killing_Moon>
- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2)
