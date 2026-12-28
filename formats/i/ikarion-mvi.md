---
id: ikarion-mvi
name: "MVI1 and MVI2 (Ikarion)"
also_known_as: ["Ikarion Movie"]
kinds: ["animation"]
extensions: ["mvi"]
mime_types: []
platforms: ["DOS", "Windows"]
developers: ["Ikarion"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "original software"]
---

# MVI1 and MVI2 (Ikarion)

Two film formats of the German maker Ikarion with the same ending. MVI1 has 256 colours and is packed with copies and runs. MVI2 has true colour and builds the picture from a store of 4096 small tiles for brightness and colour.

## How to recognise it

MVI1 starts with the letters `VR6MVI`, MVI2 with `MVI2`.

## Versions and variants

| Start | Version number | Picture |
|---|---|---|
| `VR6MVI` | 0x302, 0x310 | 256 colours, 320 × 200 |
| `MVI2` | 0x101 | 15 bits, multiples of 64 × 64 |

## What opens it

| Program | What it does |
|---|---|
| [NihAV Game Tool](https://nihav.org/game_tool.html) | converts both. It doesn't know what flag 2 of MVI1 means |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2), file `src/input/decoders/ikarion.rs`: a reader of both

## Samples

None recorded yet.

## Original software

- [Das Hexagon-Kartell](https://archive.org/details/msdos_Hexagon-Kartell_Das_1996), DOS, 1996, two discs
- [Das Hexagon-Kartell on the disc of Bestseller Games 27](https://archive.org/details/bestseller-games-27), November 1998, full version
- [Caribbean Disaster](https://archive.org/details/caribbean-disaster-pc-joker-09-98), DOS, full version from PC Joker 9/98

These are games of the maker. It is not known which of them has `.mvi` files: the lists show only images of the discs. The lists of Mad News, Pinball Wizard 2000 and Zeppelin show none.

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

**MVI1.** After `VR6MVI` and the version (2 bytes) come groups of frames up to the end of the file:

1. number of frames (2 bytes)
2. number a of sound blocks for a frame (2)
3. only in version 0x310: number g of frames that share their sound (1), number p of such groups in advance (1)
4. size of the list of sizes (2)
5. the size of each frame, as a number with 7 bits in each byte, the lowest first. The highest bit of a byte tells that another one follows
6. the frames

A sound block has 400 bytes, so the sound of a frame has 400 × a bytes. Samples have 8 bits without a sign, left and right in turn, 22,050 in a second. A frame lasts 60 thousandths of a second.

*Frame:*

- If g isn't 0 and the number of the frame in its group, from 0 on, is a multiple of g, sound comes first: at the start of a group p × g times the sound of a frame, otherwise g times.
- Flags (1 byte): 1 = sound of one frame follows (only if g is 0), 2 = unknown, 4 = picture follows, 8 = palette follows, in this order.

Picture and palette are packed in the same way. The picture changes the last one. It has 320 × 240 pixels, of which the upper 200 rows are shown. The palette has 768 bytes: all 256 reds, then all greens, then all blues, up to 63. It starts from zeros, not from the old palette.

| Byte | Meaning |
|---|---|
| 0x00 | skip as many bytes as the next 2 bytes say |
| 0x01–0x7F | skip this many bytes |
| 0x80–0x9F | byte − 0x80 + 1 plain bytes follow |
| 0xA0–0xBF | byte − 0xA0 + 2 bytes get the value that follows |
| 0xC0–0xFF | copy byte − 0xC0 + 2 bytes. The distance back follows, as a number with 7 bits in each byte, at most 3 bytes |

**MVI2:**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `MVI2` |
| 4 | 2 | 0x101 |
| 6 | 2 | number of frames n |
| 8 | 2 | time t of a frame in thousandths of a second |
| 10 | 1 | width / 64 |
| 11 | 1 | height / 64 |
| 12 | 6 | 5, 5, 5, 12, 2, 2: bits of the three colour parts, bits of a tile number, and probably 2 for tiles of 4 × 4 |
| 18 | 1 | number b of frames whose sound comes in advance |
| 19 | 4 | flags, unknown |
| 23 | 4n | sizes of the frames |

*Frame:*

1. flags (1 byte), unknown
2. sound: for the frame with number f from 0 on, t × (b + f + 1) × 22.05 less t × (b + f) × 22.05 bytes, both rounded down. The first frame has t × (b + 1) × 22.05 bytes. It is IMA ADPCM with 22,050 samples in a second; the lower half of a byte is the left channel, the upper half the right
3. number of new tiles (2)
4. the tiles, 10 bytes each: 16 values of 5 bits, the lowest bits first, for 4 × 4 places row by row
5. tile numbers with 12 bits, the lowest bits first, 576 bytes for each square of 64 × 64 pixels

New tiles are written into a store with 4096 places, one after another. The place goes on from frame to frame and starts again with 0 after 4095.

The squares of 64 × 64 go from left to right and from top to bottom. Each has 256 numbers for the brightness y (16 × 16 tiles), then 64 for the colour v (8 × 8 tiles), then 64 for the colour u. The values of u and v count for 2 × 2 pixels each. The colour of a pixel is worked out with whole numbers; every division drops the rest:

- u' = (u − 15) × 15 / 24, v' = (v − 15) × 15 / 44
- red = y + (1140 u' + 650 v') / 1000
- green = y − (324 u' + 677 v') / 1000
- blue = y − (1317 u' − 1780 v') / 1000

The results are cut to 0 to 31.

## Open questions and notes

- Which of the two colour parts is called u and which v is a choice of this page.
- This rests on one reader. No search for a second one was made.

## Sources

- Date: no source
- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2)
