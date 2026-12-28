---
id: paco-video
name: "PACo video"
also_known_as: ["PACo", "CoSA PACo"]
kinds: ["animation"]
extensions: ["paco"]
mime_types: []
platforms: ["Classic Mac OS", "Windows"]
developers: ["CoSA"]
first_released: "<=1992"
date_basis: "sourced limit: an advertisement for PACo Producer 2.0 in Macworld, May 1992"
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

# PACo video

A film format for multimedia CD-ROMs of the early 1990s, used in Iron Helix, Hell Cab and others. Each frame changes a rectangle with runs of single pixels, pairs and groups of four, and it has a second, closer way of writing for rows with few colours.

## How to recognise it

The file starts with the bytes 00 01 00 26.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [ScummVM](https://www.scummvm.org/) | plays it in games of the Director engine |
| [NihAV Game Tool](https://nihav.org/game_tool.html) | converts it. It takes 11,025 samples in a second for all files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ScummVM, `paco_decoder.cpp`](https://github.com/scummvm/scummvm/blob/64ce4b065f92c5f1c326e9bbf7f793c559a44383/video/paco_decoder.cpp): a reader
- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2), file `src/input/decoders/paco.rs`: another reader
- [Iron Helix, manual for Windows](https://archive.org/details/manual-iron-helix-windows), 1993: thanks CoSA and says what PACo Producer does
- [Quicktime Handbook](https://archive.org/details/quicktimehandboo0000davi), 1992: on PACo Producer beside QuickTime

## Samples

None recorded yet.

## Original software

The program that wrote the films is PACo Producer by the Company of Science and Art (CoSA), for Classic Mac OS and Windows. It was not found; archive.org was searched on 28 December 2026. A demo of version 2.0.1 is named in the book [Multimedia power tools](https://archive.org/details/multimediapowert00jerr), 1993. Games with such films:

- [Hell Cab](https://archive.org/details/hell-cab), Windows, 1993; the players `PACOP.EXE`, `PACO.DLL` and `PACOPLAY.DLL` are in `HCDATA/PA`
- [Hell Cab](https://archive.org/details/hell_cab.toast_), Classic Mac OS, 1993
- [Iron Helix](https://archive.org/details/IronHelix), Classic Mac OS
- [Iron Helix](https://archive.org/details/iron-helix-win31), Windows 3.1

## Related formats

[Paco film (Cydonia)](../c/cydonia-paco.md) has nothing in common with it but the name.

## Technical specification

Numbers have the high byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | 1 |
| 2 | 2 | 0x26, the size of the head |
| 4 | 2 | width |
| 6 | 2 | height |
| 8 | 2 | frames in a second, with a sign. A number below 0 mostly means that there is sound; its value counts. 0 = as fast as possible |
| 10 | 2 | flags; 0x100 = sound |
| 12 | 4 | size of the largest part |
| 16 | 4 | 0 |
| 20 | 4 | flags for the sound |
| 24 | 2 | number of frames n |
| 26 | 2 | the same again |
| 28 | 2 | 8 |
| 30 | 2 | 0x600 |
| 32 | 4 | flags |
| 36 | 2 | 0 |
| 38 | 4n | size of each frame |

A frame is a row of parts: kind (1 byte), size with these 4 bytes (3 bytes), data.

| Kind | Data |
|---|---|
| 0 | nothing |
| 2 | palette. If the first byte is 0x30, it is the standard palette of the Macintosh with 256 colours. If it is 0x10, the colours follow 8 bytes after the start of the data, red, green, blue up to 255 |
| 3 | probably a delay |
| 4 | sound: a number of 2 bytes, 2 unknown bytes, then samples of 8 bits without a sign, one channel |
| 8 | picture |
| 11 | end of the frame |

In ScummVM the bits 10 to 12 of the number of a sound part give the samples in a second: 0 = 5563, 1 = 7418, 2 = 11,127, 3 = 22,254.

**Picture:** left column, top row, width and height of the rectangle (2 bytes each), way of packing (1), unused (1), then the steps. The low 4 bits of the way are 1 if the rows come one after another and 2 if every second row comes: first the rows 0, 2, 4 … of the rectangle, then 1, 3, 5 …. The bit 0x20 tells that the short form occurs.

A row ends when the width of the rectangle is reached. Each row starts in the normal form:

| Byte | Meaning |
|---|---|
| 0x00 | long step: a number of 2 bytes follows. Its high 4 bits are the kind, see below, the low 12 bits the length n |
| 0x01–0x7F | this many plain pixels |
| 0x80–0xFD | 256 − byte pixels get the colour that follows |
| 0xFE, m | m pixels stay as they were. If m is 0, the short form starts for the rest of the row |
| 0xFF, m | m below 0x80: two pixels follow, which are drawn m times. Otherwise four pixels follow, which are drawn 256 − m times |

| Kind | Long step |
|---|---|
| 0 | n plain pixels |
| 1 | n pixels of the colour that follows |
| 2 | two pixels follow, n times |
| 3 | four pixels follow, n times |
| 4 | n pixels stay as they were |
| 5 | the row ends, and n more rows stay as they were |
| 15 | end of the picture |

**Short form.** First a number of 2 bytes: for each bit that is 1, the lowest first, a new colour for one of 16 places follows. The places keep their colours from one row to the next in the same picture. Then come steps. The high half of a byte is the kind, the low half a number c:

| Kind | Meaning |
|---|---|
| 0 | c is the kind of a long step, 0 to 5 as above. The length follows (1 byte). All colours are half bytes, places in the table: in kind 0 the upper half first and a new byte for every two pixels, in 1 one byte with the place in its lower half, in 2 one byte, in 3 two bytes |
| 1–7 | this many pixels. The first has the place c, the others follow as half bytes, the upper half first |
| 8–13 | 16 − kind pixels with the place c |
| 14 | c pixels stay as they were |
| 15 | c below 8: one byte with two places, drawn c times. Otherwise two bytes with four places, drawn 16 − c times |

After an uneven number of half bytes the rest of the last byte isn't used.

## Open questions and notes

- With a rate of 0 the NihAV tool shows 10 frames in a second and ScummVM 60.
- The NihAV tool sees sound in a rate below 0, ScummVM in the flag 0x100. ScummVM remarks that the rate is not always right for this.

## Sources

- Date, maker: [Macworld, May 1992](https://archive.org/details/MacWorld_9205_May_1992)
- Years of the games: <https://en.wikipedia.org/wiki/Iron_Helix> and <https://en.wikipedia.org/wiki/Hell_Cab>
- [ScummVM, `paco_decoder.cpp`](https://github.com/scummvm/scummvm/blob/64ce4b065f92c5f1c326e9bbf7f793c559a44383/video/paco_decoder.cpp)
- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2)
