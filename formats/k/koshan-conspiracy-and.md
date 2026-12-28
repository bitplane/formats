---
id: koshan-conspiracy-and
name: "AND animation (The Koshan Conspiracy)"
also_known_as: ["B.A.T. II animation"]
kinds: ["animation"]
extensions: ["and"]
mime_types: []
platforms: ["DOS"]
developers: ["Computer's Dream"]
first_released: "<=1992"
date_basis: "sourced limit: the year of the game"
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

# AND animation (The Koshan Conspiracy)

Animations with 256 colours from the adventure game B.A.T. II – The Koshan Conspiracy (1992). The frames are packed with a run length packing that puts one run and up to three single pixels into one step.

## How to recognise it

There is no signature. At offset 2 stand the width and height, at 774 the number of frames, and the sizes of the frames fill the rest of the file.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [NihAV Game Tool](https://nihav.org/game_tool.html) | turns the animation into an AVI or a series of pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2), file `src/input/decoders/and.rs`

## Samples

- On the disc `msdos_BAT_2_-_The_Koshan_Conspiracy_CD_1992` below, in `KCD/FMV`: `FMV00.AND` (1,762,982 bytes), `FMV02.AND` (14,273,288 bytes) and `FMV03.AND` (34,890,532 bytes)

## Original software

- [B.A.T. II: The Koshan Conspiracy](https://archive.org/details/msdos_BAT_2_-_The_Koshan_Conspiracy_CD_1992), DOS, 1992, the CD version, runs in the browser
- [B.A.T. II: The Koshan Conspiracy](https://archive.org/details/BAT_2_Koshan_Conspiracy), DOS, 1992, Ubi Soft, the CD with its manual
- [B.A.T. II: The Koshan Conspiracy](https://archive.org/details/Koshan-Conspiracy-en-1440k-flux), DOS, English, exact images of the diskettes

None of them was opened for this page.

## Related formats

None known.

## Technical specification

Numbers have 2 bytes, low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | unknown |
| 2 | 2 | width, up to 320 |
| 4 | 2 | height, up to 200 |
| 6 | 768 | palette, red, green, blue up to 63 |
| 774 | 2 | number of frames n |
| 776 | 2n | size of each frame |

The frames follow. A frame with the size 0 is the same as the one before. All others are written from the top left on, over the old frame:

| Byte | Meaning |
|---|---|
| 0x00–0x7F | byte + 1 pixels of the colour that follows |
| 0x80–0xBF | (byte − 0x80) + 1 pixels of the first colour that follows, then 1 pixel of the second |
| 0xC0–0xDF | (byte − 0xC0) + 1 pixels of the first colour, then 2 pixels of the second |
| 0xE0–0xEF | (byte − 0xE0) + 1 pixels of the first colour, then 3 pixels of the second |
| 0xF0–0xFE | 256 − byte plain pixels follow |
| 0xFF | end of a row. The reader does nothing here |

The reader shows 12.5 frames in a second. The file has no value for it as far as is known.

## Open questions and notes

- This rests on one reader. No search for a second one was made.

## Sources

- Date: <https://en.wikipedia.org/wiki/The_Koshan_Conspiracy>
- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2)
