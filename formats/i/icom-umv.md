---
id: icom-umv
name: "UMV video (Dracula Unleashed, Are You Afraid of the Dark)"
also_known_as: ["umv-dracula", "umv-afraid"]
kinds: ["animation"]
extensions: ["umv"]
mime_types: []
platforms: ["DOS"]
developers: []
first_released: "<=1993"
date_basis: "sourced limit: the year of the older game"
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

# UMV video (Dracula Unleashed, Are You Afraid of the Dark)

Films of the games Dracula Unleashed (1993) and Are You Afraid of the Dark? The Tale of Orpheo's Curse (1994). The parts and the packing are nearly those of the older format IMV of ICOM Simulations, but all numbers have 4 bytes and the high byte first.

## How to recognise it

There is no signature. At offset 8 stands the number 2 (4 bytes, high byte first), the kind of the first part. The first number is its size.

## Versions and variants

| Game | Sound |
|---|---|
| Dracula Unleashed | samples without a sign |
| Are You Afraid of the Dark? | samples with a sign |

The file doesn't tell which of the two it is.

## What opens it

| Program | What it does |
|---|---|
| [NihAV Game Tool](https://nihav.org/game_tool.html) | converts pictures and sound. The user has to choose the game |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2), file `src/input/decoders/umv.rs`: a reader

## Samples

- On the disc `afraid-1-1-c` below, in `ANIMS`: `AA020006.UMV` (5,017,600 bytes), `A_110A02.UMV` (460,800 bytes) and others

## Original software

- [Are You Afraid of the Dark? The Tale of Orpheo's Curse](https://archive.org/details/afraid-1-1-c), DOS, 1995, image of the disc
- [Are You Afraid of the Dark? The Tale of Orpheo's Curse](https://archive.org/details/afraid_of_dark_orpheos_curse_pc_cdrom), DOS, 1994, image of the disc
- [Dracula Unleashed](https://archive.org/details/msdos_Dracula_Unleashed_1993), DOS, 1993, runs in the browser
- [Dracula Unleashed](https://archive.org/details/dracula-unleashed_202406)

None of them was opened for this page.

## Related formats

- [IMV video (ICOM Simulations)](../i/icom-imv.md) is the older format with numbers of 2 bytes.

## Technical specification

Numbers have 4 bytes and the **high** byte first, unless something else is said. The file is a row of parts that are gathered in blocks. Each part has a head of 12 bytes:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | size of the part with this head |
| 4 | 4 | size of the part before |
| 8 | 4 | kind |

| Kind | Data |
|---|---|
| 1 | head of the film, see below |
| 2 | start of a block: offset of the next block in the file; 0 in the last one |
| 4 | frame with changes |
| 8 | whole frame |
| 0x20 | whole frame with colours |
| 0x40 | palette |
| 0x80 | end of the block. The size can be 0. In the last block it ends the film |

**Head of the film,** in the first block, offsets in the data:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 8 | probably the place of the picture, x and y |
| 8 | 4 | width |
| 12 | 4 | height |
| 16 | 4 | frames in a second |
| 20 | 4 | samples in a second |

The whole part has at least 52 bytes.

**Frames** start with the number of the frame and the offset of the sound, counted from the start of the block; 0 means no sound. At that place stand samples in a second / frames in a second (rounded down) samples of 8 bits, one channel. Then follows:

- **Kind 8:** width × height pixels, row by row.
- **Kind 0x20:** the offset of the colours in the part, counted from its head: width × height + 24. Then the pixels. If the part goes on after them, the colours follow as in kind 0x40.
- **Kind 4:** changes up to the end of the part. The picture is taken as one row of pixels in groups of eight. For each group there is a byte with a bit for each pixel, the highest first; for each 1 the new pixel follows. The byte 5 is special, because another byte follows it at once. If that isn't 0, a number of 2 bytes (high byte first) comes next, and this many groups stay as they were. If it is 0, the 5 is a normal byte with bits, whose two pixels come after the 0.

**Colours:** number of the first colour, count, then red, green, blue up to 255. In Dracula Unleashed a count of 255 with 768 bytes of colours means 256.

## Open questions and notes

- The tool doesn't play the sound of the last block, although its frames can have an offset for it.
- This rests on one reader. No search for a second one was made.

## Sources

- Date: <https://en.wikipedia.org/wiki/Dracula_Unleashed>
- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2)
