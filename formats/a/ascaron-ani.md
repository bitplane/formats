---
id: ascaron-ani
name: "ANI animation (Ascaron)"
also_known_as: ["Pole Position animation"]
kinds: ["animation"]
extensions: []
mime_types: []
platforms: ["DOS"]
developers: ["Ascaron"]
first_released: "<=1996"
date_basis: "sourced limit: the year of the game, by the item of its [German disc](https://archive.org/details/poleposition_201708)"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "extension", "samples"]
---

# ANI animation (Ascaron)

Films with 256 colours from the German racing manager Pole Position by Ascaron. Each frame is stored whole and packed with LZSS, and so is the sound.

## How to recognise it

The first four bytes are `ANI` and 0x09.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [NihAV Game Tool](https://nihav.org/game_tool.html) | turns the film into an AVI or a series of pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2), file `src/input/decoders/asc_anim.rs`

## Samples

None recorded yet.

## Original software

- [Pole Position](https://archive.org/details/poleposition_201708), Ascon, 1996, the German disc for DOS
- [Pole Position, Gold Edition](https://archive.org/details/pole-position_202403), Ascaron, 1997, a later edition

None of them was opened for this page.

## Related formats

None known.

## Technical specification

Numbers have 4 bytes, low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | `ANI`, 0x09 |
| 0x04 | 4 | width, up to 640 |
| 0x08 | 4 | height, up to 480 |
| 0x0C | 4 | unknown |
| 0x10 | 4 | samples in a second |
| 0x14 | 4 | samples in a block of sound |
| 0x18 | 4 | size of a frame, width × height |
| 0x1C | 4 | number of frames |
| 0x20 | 4 | number of frames once more |
| 0x24 | 12 | unknown |

After it, packed blocks follow each other up to the end of the file: sound, picture, palette, sound, picture, palette and so on. No sizes are given. A block ends when all its bytes are unpacked, and the next one starts with the next byte of the file.

- **Sound:** 8 bits without sign, one channel. The size stands at 0x14.
- **Picture:** width × height pixels, top row first.
- **Palette:** its first unpacked byte is 0 or 1. With 0 the block ends there, and the old palette stays. With 1, 768 bytes follow in the same block: red, green, blue up to 63.

**LZSS.** Each block starts with a fresh window of 4096 bytes filled with 0x20, and writing begins at 4078. A byte holds 8 flags, the lowest first. 1 is a plain byte. 0 is a copy of 2 bytes: the first byte is the lower part of the place in the window, the upper half of the second byte the upper part (× 256), and the lower half + 3 the length.

One frame lasts as long as its block of sound. If the block has less than 256 samples, the reader takes that number as frames in a second instead.

## Open questions and notes

- This rests on one reader. No search for a second one was made.
- An older format of the company is described at [ascon-animation](../a/ascon-animation.md).

## Sources

- Date: the year of the game, by the item of its [German disc](https://archive.org/details/poleposition_201708)
- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2)
