---
id: hercules-etv
name: "ETV video (Hercules)"
also_known_as: []
kinds: ["animation"]
extensions: ["etv"]
mime_types: []
platforms: ["Windows"]
developers: ["Disney Interactive"]
first_released: "<=1997"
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

# ETV video (Hercules)

Videos with 256 colours from Disney's game Hercules (1997). Frames are made of squares of 4 × 4 pixels and packed with Rob Northen's packer (RNC), which is described in full below. The file is cut into packets of one second each.

## How to recognise it

The file starts with the letters `ETV` and the byte 0x0A.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [NihAV Game Tool](https://nihav.org/game_tool.html) | turns the file into an AVI or a series of pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2), files `src/input/decoders/etv.rs` and, for the packing, `src/input/util/rnc.rs`

## Samples

- In `HERCULES.rar` of the first item below: `VIDDATA/1.ETV` (1,219,788 bytes) to `VIDDATA/11.ETV` (49,611,359 bytes)

## Original software

- [Hercules](https://archive.org/details/hercules_202404), Windows, the files of the disc
- [Hercules, demo](https://archive.org/details/13-hercules-demo-game-shots-disney), Windows 95, Italian, two levels
- [Hercules](https://archive.org/details/hercules_202507), Windows, Spanish edition of 2001
- [Hercules](https://archive.org/details/hercules_202601), Windows, Russian edition of 2000
- [Hercules](https://archive.org/details/Disney_Hrcules_1997_PTBR_), Windows, 1997, Portuguese

None of them was opened for this page.

## Related formats

None known.

## Technical specification

Numbers have 4 bytes, low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | `ETV`, 0x0A |
| 0x04 | 4 | width, a multiple of 4 |
| 0x08 | 4 | height, a multiple of 4 |
| 0x0C | 4 | number of frames |
| 0x10 | 4 | frames in a second |
| 0x14 | 4 | sound channels, 1 or 2 |
| 0x18 | 4 | samples in a second |
| 0x1C | 4 | bits of a sample, 8 or 16 |
| 0x20 | 8 | unknown |
| 0x28 | 800 | sizes of up to 200 packets; a 0 ends the list |

The packets begin at 0x348. A packet has the sound of one second, then the frames of that second. Samples of 8 bits have no sign, those of 16 bits have one.

**Frame:** a size (4 bytes) and a byte. If the byte isn't 0, a palette of 768 bytes follows (red, green, blue up to 255), and 8192 bytes that the reader calls noise data and doesn't use. Then comes the size of the packed data (it counts its own 4 bytes) and the packed data. It unpacks to:

1. 2 bits for each square of 4 × 4 pixels, from left to right and from top to bottom, the lowest bits of a byte first
2. the pixels

| Bits | Square |
|---|---|
| 0 | 16 pixels, one byte each, top row first |
| 2 | one colour for the whole square |
| 1, 3 | stays as it was |

**RNC packing, method 2.** The header has 18 bytes, and here numbers have the high byte first: `RNC`, the method 2, the size after unpacking (4 bytes), the packed size without the header (4 bytes), two checksums (2 bytes each) and 2 more bytes.

After it single bits and whole bytes are mixed. When a bit is needed and none is left, a byte is taken from the data and its bits are used from the top one down. Whole bytes are always the next ones of the data. The first two bits are thrown away. After that:

| Bits | Meaning |
|---|---|
| 0 | one plain byte follows |
| 1 0 a 0 | copy 4 + a bytes |
| 1 0 a 1 b | copy 6 + 2a + b bytes. But if a and b are both 1, 4 more bits give a number n, highest bit first, and (n + 3) × 4 plain bytes follow |
| 1 1 0 | copy 2 bytes |
| 1 1 1 0 | copy 3 bytes |
| 1 1 1 1 and a byte n | copy n + 8 bytes. If n is 0, one more bit follows: 0 ends the data, 1 does nothing |

Then comes the distance of the copy. When 2 bytes are copied, it is one byte + 1. In all other cases bits for the upper part H come first, then a byte for the lower part, and the distance is 256 × H + the byte + 1:

| Bits | H |
|---|---|
| 0 | 0 |
| 1 1 0 | 1 |
| 1 0 0 x | 2 + x |
| 1 x 1 y 1 | 4 + 2x + y |
| 1 x 1 y 0 z | 8 + 4x + 2y + z |

A copy can overlap what it writes.

## Open questions and notes

- The packer has a method 1 too, which works in another way. The reader doesn't take it.
- This rests on one reader. No search for a second one was made.

## Sources

- Maker: [the case of the game](https://archive.org/details/70495disneysherculeswindowsfrontcover) at archive.org
- Date: <https://en.wikipedia.org/wiki/Hercules_(1997_video_game)>
- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2)
