---
id: discworld-2-bmv
name: "Discworld film (BMV)"
also_known_as: ["BMV", "Tinsel BMV"]
kinds: ["video"]
extensions: ["bmv"]
mime_types: []
platforms: ["DOS", "Windows"]
developers: ["Teeny Weeny Games", "Perfect Entertainment"]
first_released: "1996"
date_basis: "sourced: the year of Discworld II"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["documentation"]
---

# Discworld film (BMV)

The films of the games Discworld II and Discworld Noir. The picture is painted over the last one with runs of copied, new and repeated pixels, whose lengths are made of half bytes. The packet of a frame can also tell the game to show a line of text.

## How to recognise it

The films of Discworld II have no signature and no head. The first byte is a kind of packet (see below), followed by its size.

## Versions and variants

- Discworld II: 256 colours, 640 × 429 pixels, no head
- Discworld Noir: a head of 40 bytes, 16 bits a pixel

## What opens it

| Program | What it does |
|---|---|
| [FFmpeg](https://ffmpeg.org/) | plays and converts the films of Discworld II |
| [ScummVM](https://www.scummvm.org/) | plays both kinds in the games |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- FFmpeg, [`bmv.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/bmv.c), [`bmvvideo.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/bmvvideo.c) and [`bmvaudio.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/bmvaudio.c): reader for Discworld II
- ScummVM, [`bmv.cpp`](https://github.com/scummvm/scummvm/blob/64ce4b065f92c5f1c326e9bbf7f793c559a44383/engines/tinsel/bmv.cpp): reader for both games

## Samples

- [Discworld II](https://archive.org/details/msdos_Discworld_2_-_Missing_Presumed_1996): `dw2/ARNIE.BMV`, `BOMB.BMV`, `CONCERT.BMV`, `INTRO.BMV` (not opened)
- [Discworld Noir](https://archive.org/details/disc-noir): `DiscNoir/cd1/epilogue.bmv`, `evilmap.bmv` (not opened)

## Original software

- [Discworld II: Missing Presumed...!?](https://archive.org/details/msdos_Discworld_2_-_Missing_Presumed_1996), Perfect Entertainment, 1996, for DOS
- [Discworld II, demo](https://archive.org/details/Discworld_II_demo), 1996
- [Discworld II: Mortality Bytes!](https://archive.org/details/psx_discwrl2), the American version for the PlayStation, 1997
- [Discworld Noir, German edition](https://archive.org/details/disc-noir), 1999, for Windows

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

**Head, only in Discworld Noir**

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 4 | signature, not named by the reader |
| 4 | 4 | size of the data |
| 8 | 4 | size of a slot |
| 12 | 4 | number of frames |
| 16 | 2 | slots to load before the start |
| 18 | 2 | slots in memory |
| 20 | 2 | frames in a second × 256 |
| 22 | 2 | size of the sound in a packet |
| 24 | 2 | how much less it is with bit 6, see below |
| 26 | 1 | kind of sound |
| 27 | 1 | kind of picture |
| 28 | 2 | width |
| 30 | 2 | height |
| 32 | 8 | unknown |

ScummVM takes 640 × 432 pixels for this game whatever the head says. The slots start after the head.

Discworld II has 12 frames in a second and slots of 25,600 bytes.

**Packets**

| Size | Meaning |
| --- | --- |
| 1 | kind |
| 3 | size of the data. Not there with the kinds 0 and 1 |
| | data |

Kind 0: go on at the start of the next slot. (FFmpeg just skips all bytes 0.) Kind 1: end of the film. In all others the bits tell what the data holds, in this order:

| Bit | Size | Meaning |
| --- | --- | --- |
| 5 | 1 + n × 65 | sound: number n of blocks and the blocks. Discworld Noir: as many bytes as the head says, less the number at 24 if bit 6 is set |
| 4 | 8 or 10 | show a text. 8 bytes if bit 7 is set, else 10 |
| 3 | 768 | palette, 256 × red, green, blue, 8 bits each. In Discworld Noir these bytes are skipped |
| 2 | 2 | distance D, signed |
| | rest | the picture |

Without bit 2 the distance D is −640 if bit 0 is set, and 0 if not. In Discworld Noir it is counted in bytes, so it is −1280.

**Text**

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 2 | x |
| 2 | 2 | y |
| 4 | 2 | number of the text |
| 6 | 1 | how many frames it stays |
| 7 | 1 or 3 | 8 bytes: number of the font. 10 bytes: a colour, red, green, blue |

**Picture of Discworld II.** The pixels are treated as one long line from the top left to the bottom right. If D is 0 or more, or −640 or less, the data is read from front to back and the pixels are set from the first to the last. If D lies between −640 and 0, both go backwards: the data is read from its last byte to the first, and the pixels are set from the last to the first.

The data is a chain of codes made of half bytes, the lower half of a byte first. To read a code:

1. Start with value 0 and shift 0.
2. Take a half byte h. If h is less than 4, add h shifted left by the shift, add 2 to the shift, and repeat this step.
3. Else add h shifted left by the shift. The code is complete.

The lowest bit of the value chooses the way, the rest is a length: value / 2 (rounded down) − 1.

There are three ways that take turns: 1, 2, 3, 1 and so on. With a lowest bit of 0 the next one is used, with 1 the one after it. Before the first code the way is 3, so the first is 1 or 2.

| Way | Meaning |
| --- | --- |
| 1 | copy pixels from the place D further on, one after the other. So with −640 it is the row above, with 0 the pixels just stay |
| 2 | new pixels, 1 byte each |
| 3 | repeat the pixel set last |

The new pixels of way 2 start at the next whole byte. If a code ended with the lower half of a byte, the upper half is kept and starts the code after the pixels. When the picture is full, it is complete.

A row of 0 above the picture must be there for way 1, because D can point to it.

**Picture of Discworld Noir.** It starts with changes to the palette of 2048 colours with 2 bytes each (5 bits red, 6 bits green, 5 bits blue). Counting starts with colour 8. Repeat:

1. Read a byte b. Below 0x90: read 2 more bytes as a number w. The count is w & 0xFFF and the gap is b × 16 + w / 4096. From 0x90 on: the count is (b & 7) + 1 and the gap is b / 8 − 17.
2. Read as many colours as the count says.
3. Skip as many colours as the gap says. If the gap is 0, stop.

Then come codes as above, always forwards, with lengths in pixels of 2 bytes. Way 2 has for each pixel a byte that is changed to v = (b + 1) & 0xFF, and then its two highest bits move to the bottom: v = (v & 0x3F) × 4 + v / 64.

| v | Colour |
| --- | --- |
| 0–6 | colour (v + 1) × 256 + next byte |
| 7 | the next 2 bytes are the colour itself |
| 8–255 | colour v |

It ends with the data.

**Sound of Discworld II.** 22,050 samples in a second, 16 bits, two channels. A block of 65 bytes gives 32 samples for each channel. Its first byte is turned right by one bit. The lower half then chooses the factor for the left channel and the upper half that for the right one, from: 16512, 8256, 4128, 2064, 1032, 516, 258, 192, 129, 88, 64, 56, 48, 40, 36, 32. The other 64 bytes are signed numbers, left and right in turn. Each is multiplied by its factor and divided by 32.

## Open questions and notes

- When the pixels are set backwards, FFmpeg writes each run one place too far to the front, and reads the new pixels one place too far too. That looks like a slip. The page follows ScummVM.
- ScummVM adds each number of the sound to the sample before it, FFmpeg takes the numbers as the samples themselves.

## Sources

- Date: <https://en.wikipedia.org/wiki/Discworld_II:_Missing_Presumed...!%3F>
- [`bmv.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/bmv.c)
- [`bmvvideo.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/bmvvideo.c)
- [`bmvaudio.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/bmvaudio.c)
- [`bmv.cpp`](https://github.com/scummvm/scummvm/blob/64ce4b065f92c5f1c326e9bbf7f793c559a44383/engines/tinsel/bmv.cpp)
