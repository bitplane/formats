---
id: los-justicieros-vip
name: "VIP video (Los Justicieros)"
also_known_as: ["Zorton Brothers video", "VIP01"]
kinds: ["animation"]
extensions: ["vip"]
mime_types: []
platforms: ["DOS"]
developers: ["Dinamic Multimedia"]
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
needs: []
---

# VIP video (Los Justicieros)

Films of the shooting game Los Justicieros, known as Zorton Brothers in arcades. Frames are packed with run lengths or with two colours and a pattern for each block. The film can also fade the picture in and out.

## How to recognise it

The file starts with the letters `VIP01` and a digit.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [NihAV Game Tool](https://nihav.org/game_tool.html) | converts pictures and sound |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2), file `src/input/decoders/zorton.rs`: a reader

## Samples

- On the disc of the first item below, in `FILES`: `CLAPS.VIP` (28,529 bytes), `ENOUGH.VIP` (15,386 bytes), `EX_DOCT.VIP` (159,395 bytes), February 1996

## Original software

- [Los Justicieros](https://archive.org/details/pcfsite-los-justicieros), DOS, image of the CD
- [Los Justicieros](https://archive.org/details/Los_Justicieros_Spain), DOS, Spain
- [Los Justicieros](https://archive.org/details/msdos_Los_Justicieros_1996), DOS, 1996

None of them was opened for this page.

The game follows a laserdisc game for arcades: [Los Justicieros (Zorton Brothers)](https://archive.org/details/los-justicieros-zorton-brothers-picmatic-1993-cav-pal-spanish), Picmatic, 1993.

## Related formats

None known.

## Technical specification

Numbers have 2 bytes and the low byte first, unless something else is said.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 6 | `VIP01` and a digit |
| 6 | 2 | unknown |
| 8 | 2 | width, a multiple of 4 up to 320 |
| 10 | 2 | height, a multiple of 4 up to 240 |
| 12 | 4 | 0 |
| 16 | 2 | 125 |
| 18 | 2 | unknown |
| 20 | 12 | 0 |

From 32 on, the parts follow. Each has a head of 8 bytes:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | size of the data |
| 2 | 1 | time that the part takes, in units of 1/25 of a second |
| 3 | 1 | kind |
| 4 | 1 | unknown |
| 5 | 1 | length of a fade |
| 6 | 2 | 0xC060 |

| Kind | Data |
|---|---|
| 0 | nothing changes |
| 2 | palette: first colour, count (1 byte each), then red, green, blue up to 63 |
| 3 | whole picture, plain |
| 4 | whole picture, run lengths |
| 5 | changes, run lengths |
| 6 | changes in blocks of 4 × 4 pixels |
| 7 | sound: 8 bits without a sign, one channel, 11,025 samples in a second |
| 9 | ignored |
| 11 | blocks of 4 × 2 pixels |
| 12 | all colours become black |
| 13 | palette as in kind 2 that is faded in from black |
| 14 | the present palette is faded out to black |

The time of kinds 2, 7, 9 and 12 isn't counted. The tool shows a new picture every two units, that is 12.5 in a second. For a fade it counts the length down by 2 with each picture. While fading in, all colours have the brightness (length − rest) / length, while fading out rest / length.

**Kind 4.** Each row, from the top, is filled with steps until it is full:

| Byte | Meaning |
|---|---|
| 0x00–0x7F | byte + 1 plain pixels follow |
| 0x80–0xFF | byte − 0x7F pixels get the colour that follows |

**Kind 5.** 2 unknown bytes, then the number of strips (2 bytes). Each strip has a number of rows to skip (1 byte), an unknown byte, the number of rows (1 byte) and another unknown byte. The skip counts from the end of the strip before. For each row there is a number of steps (1 byte). Each step is a number of pixels to skip (1 byte) and then a step like those of kind 4.

**Kind 6.** Number of strips (1 byte). Each strip has a number of block rows to skip and a number of block rows (1 byte each). For each block row there is a number of steps (1 byte). A step is a number of blocks to skip (1 byte) and a byte n:

- 0x00–0x7F: n blocks, each with 4 bytes of its own
- 0x80–0xFF: n − 0x7F blocks, all with the same 4 bytes

The 4 bytes are 16 bits for the pixels (2 bytes) and two colours. A bit 0 means the first colour, 1 the second. The lowest bit is the top left pixel, and the bits go row by row.

**Kind 11.** The first byte is 0 if all blocks are new. Otherwise a mask follows with one bit for each block, the highest bit of a byte first, (width / 4) × (height / 2) bits filled up to a whole byte. Only blocks with a 1 have data. The blocks go from left to right and from top to bottom. Each has two colours and one byte with a bit for each pixel, the lowest bit for the top left one, the upper row in the lower half of the byte. A bit 0 means the first colour, 1 the second.

## Open questions and notes

- Kind 6 is marked as untested in the source.
- This rests on one reader. No search for a second one was made.

## Sources

- Maker: [Wikipedia: Los Justicieros](https://en.wikipedia.org/wiki/Los_Justicieros_%28video_game%29)
- Date: <https://en.wikipedia.org/wiki/Los_Justicieros_(video_game)>
- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2)
