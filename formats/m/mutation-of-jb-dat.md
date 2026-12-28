---
id: mutation-of-jb-dat
name: "Mutation of J.B. room (DAT)"
also_known_as: []
kinds: ["raster", "animation"]
extensions: ["dat"]
mime_types: []
platforms: ["DOS"]
developers: ["Invention"]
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

# Mutation of J.B. room (DAT)

The rooms of the adventure game Mutation of J.B. (1996). A file is close to an FLC animation, but every byte is scrambled.

## How to recognise it

There is no signature, because the first bytes are scrambled too. The names are `room` and a number, with `b` after it for the second part of the game, and the ending `.dat`. After unscrambling, the number at 0x84 must be 0xF1FA.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [ScummVM](https://www.scummvm.org/) | plays the game |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- ScummVM: [`encryptedfile.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/mutationofjb/encryptedfile.cpp) (scrambling), [`animationdecoder.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/mutationofjb/animationdecoder.cpp)

## Samples

None recorded yet.

## Original software

- [Mutation of J.B.](https://archive.org/details/mutation-of-jb) (1996, DOS): the German CD-ROM
- [Mutation of J.B., budget edition](https://archive.org/details/tgs-030-v-2-track-01) (TopWare, August 1998)

None of them was opened for this page.

## Related formats

- [FLI / FLC (Autodesk Animator)](../f/fli-flc.md): the format this one comes from
- [Mutation of J.B. font (AFT)](../m/mutation-of-jb-aft.md): the fonts of the same game

## Technical specification

**Scrambling:** every byte is combined by exclusive or with a byte of a fixed table of 256 bytes. The byte at place n of the file uses entry n modulo 256. The table is in the source of ScummVM.

After that, numbers have the low byte first. The first 128 bytes are a header that ScummVM doesn't read. Then come the records:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | size, with these 16 bytes |
| 4 | 2 | 0xF1FA for a frame; others are skipped |
| 6 | 2 | number of parts; 0 means that nothing changed |
| 8 | 8 | not read |

A part has its size (4 bytes, with these 6 bytes), its kind (2 bytes) and data.

| Kind | Content |
|---|---|
| 0x0B | palette |
| 0x0C | rows that changed |
| 0x0F | whole picture of 320 × 200 |

**Palette:** number of packets (2 bytes), colours to skip (1), number of colours (1; 0 means 256), then 3 bytes for each with red, green and blue from 0 to 63.

**Whole picture:** each row starts with the number of its packets (1 byte). A packet has a count. Below 0x80, the next byte is repeated so many times. From 0x80 on, 256 - count pixels follow.

**Rows that changed:** the first row and the number of rows (2 bytes each). Each row has the number of its packets (1 byte). A packet has the number of pixels to skip and a count. Here it is the other way round: below 0x80 so many pixels follow, and from 0x80 on the next byte is repeated 256 - count times.

**Rooms:** the first frame is the background. The game uses its upper 139 rows, or all 200 for a map. The later frames hold other states of the things in the room, and the game cuts out the parts it needs. It takes only the colours 0 to 0xBF from the palette of the room. Where the screen has a colour from 0xC0 on, it doesn't draw such a part.

## Open questions and notes

- This page rests on one reader, the one in ScummVM.
- ScummVM reads the "colours to skip" and "number of colours" of a palette only once, before the packets. In an FLC file every packet has its own.

## Sources

- Date and maker: <https://en.wikipedia.org/wiki/Mutation_of_J.B.>
- [`room.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/mutationofjb/room.cpp), [`game.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/mutationofjb/game.cpp), for the names and the rooms
- [`encryptedfile.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/mutationofjb/encryptedfile.cpp)
- [`animationdecoder.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/mutationofjb/animationdecoder.cpp)
