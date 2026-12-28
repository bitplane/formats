---
id: her-interactive-avf
name: "AVF film (Her Interactive)"
also_known_as: ["AVF WayneSikes", "AVF HerInter", "ALG animation"]
kinds: ["animation"]
extensions: ["avf"]
mime_types: []
platforms: ["Windows"]
developers: ["Her Interactive"]
first_released: "<=1996"
date_basis: "sourced limit: the year of The Vampire Diaries, which uses the older kind"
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

# AVF film (Her Interactive)

Films without sound from the adventure games of Her Interactive, such as the Nancy Drew series, and from the older game The Vampire Diaries. An index at the start gives the place of each frame. The frames are packed with LZSS, and a running number is added to each byte.

## How to recognise it

The first 14 letters are `AVF WayneSikes`, or the text is `AVF HerInter`. Files of the older kind start with `ALG` and a byte 0.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [NihAV Game Tool](https://nihav.org/game_tool.html) | turns the film into an AVI or a series of pictures |
| [ScummVM](https://www.scummvm.org/) | plays the films inside the games |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ScummVM: video.cpp](https://github.com/scummvm/scummvm/blob/64ce4b065f92c5f1c326e9bbf7f793c559a44383/engines/nancy/resource/video.cpp) and [decompress.cpp](https://github.com/scummvm/scummvm/blob/64ce4b065f92c5f1c326e9bbf7f793c559a44383/engines/nancy/resource/decompress.cpp) of its engine for the Nancy Drew games
- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2), file `src/input/decoders/avf.rs`

## Samples

- The discs of [The Vampire Diaries](https://archive.org/details/TheVampireDiaries1996) have `.avf` files in the folder `CDVIDEO`: 350 on disc 1 and 281 on disc 2, for example `BHEXTD.AVF` (115,765 bytes)

## Original software

- [The Vampire Diaries](https://archive.org/details/TheVampireDiaries1996), Windows, 1996, three discs
- [Nancy Drew: Secrets Can Kill](https://archive.org/details/nancy-drew-secrets-can-kill-disc-1), Windows, two discs
- [Nancy Drew: Stay Tuned for Danger](https://archive.org/details/nancy-drew-stay-tuned-for-danger-usa-canada-rerelease), Windows, 1999, a later release
- [Nancy Drew: Message in a Haunted Mansion](https://archive.org/details/28691-CD), Windows

None of them was opened for this page.

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

**Newer files:**

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 16 | `AVF WayneSikes` or `AVF HerInter`, filled up with zeros |
| 0x10 | 2 | version: 1 or 2 |
| 0x12 | 2 | second part of the version, 0 |
| 0x14 | 1 | unknown |
| 0x15 | 2 | number of frames |
| 0x17 | 2 | width |
| 0x19 | 2 | height |
| 0x1B | 1 | bits of a pixel, 16 |
| 0x1C | 4 | time of a frame in thousandths of a second |
| 0x20 | 1 | 2 if the frames are packed, 1 if not |
| 0x21 | 19 each | index, in version 2 |

In version 1 one more byte stands before the index.

**Older files** start with `ALG`, 0. The version stands at 10 (2 bytes) and 12 (2 bytes). From offset 14 on they have the same values as the newer ones from 0x15 on, with 8 bits for a pixel, and one more byte before the index, which starts at 27.

**Index of version 2**, 19 bytes for each frame: number (2), offset in the file (4), packed size (4), size after unpacking (4), kind of the frame (1), unknown (4).

**Index of version 1 and of the older files**, 25 bytes for each frame: name (9), number (4), unknown (4), offset in the file (4), packed size (4). The size after unpacking is that of a whole frame, and all frames are of kind 0.

**Packing.** First the number of the byte in the frame (0 for the first, lower 8 bits only) is subtracted from each byte. The result is LZSS with a window of 4096 bytes filled with 0x20, writing begins at 4078. A byte holds 8 flags, the lowest first. 1 is a plain byte. 0 is a copy of 2 bytes: the first byte is the lower part of the place in the window, the upper half of the second byte the upper part (× 256), and the lower half + 3 the length.

**Kinds of frames:**

| Kind | Data |
|---|---|
| 0 | all pixels, 2 bytes each, 5 bits for each colour with red on top and blue at the bottom. In the older files 1 byte each |
| 1 | a list of steps for a new frame |
| 2 | a list of steps that change the frame before. If the size after unpacking and the packed size are 0, the frame is the same as the one before |

The steps start with a byte. All places and lengths are counted in pixels:

| Byte | Data |
|---|---|
| 0x20 | place (4 bytes), length (4 bytes), then the pixels |
| 0x40 | a colour (2 bytes), place (4 bytes), length (4 bytes): all these pixels get the colour |
| 0x80 | length (1 byte), number of places (4 bytes), the pixels, then the places (4 bytes each). The same pixels go to each place |

ScummVM skips a byte with any other value.

The older files have no palette. For The Vampire Diaries it is in BMP files of the game.

## Open questions and notes

- NihAV Game Tool only reads version 2 with frames of kind 0, and the older files. The kinds 1 and 2 and version 1 come from ScummVM alone.
- In the older files the Rust tool turns the rows over, so the bottom row comes first in the file. ScummVM's reader doesn't do it in the file that was read.
- The tool names American Laser Games together with Her Interactive as the makers.

## Sources

- Date, as a limit: [the discs of The Vampire Diaries](https://archive.org/details/TheVampireDiaries1996), 1996
- [ScummVM: video.cpp](https://github.com/scummvm/scummvm/blob/64ce4b065f92c5f1c326e9bbf7f793c559a44383/engines/nancy/resource/video.cpp)
- [decompress.cpp](https://github.com/scummvm/scummvm/blob/64ce4b065f92c5f1c326e9bbf7f793c559a44383/engines/nancy/resource/decompress.cpp)
- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2)
