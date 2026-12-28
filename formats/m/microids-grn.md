---
id: microids-grn
name: "GRN film (Microids)"
also_known_as: []
kinds: ["video"]
extensions: ["grn"]
mime_types: []
platforms: ["DOS"]
developers: ["Microïds"]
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

# GRN film (Microids)

Films with 256 colours and up to 320 × 200 pixels, with or without sound, from the strategy game Ultimate Domain, also called Genesia.

## How to recognise it

The file starts with the letters `ANIM`. The number at offset 12 is 8.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [NihAV Game Tool](https://nihav.org/game_tool.html) | turns the film into an AVI or a series of pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2), file `src/input/decoders/grn.rs`

## Samples

- [Ultimate Domain](https://archive.org/details/ultimate-domain): the disc has `.GRN` files in the folder `ANIMS`, such as `ALLIANCE.GRN` and `INTRO.GRN`

## Original software

- [Ultimate Domain](https://archive.org/details/ultimate-domain) (Microïds, 1994, DOS): CD-ROM
- [Genesia](https://archive.org/details/genesia-pc-100-compatible) (1994, DOS): floppy disk

None of them was opened for this page.

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `ANIM` |
| 4 | 4 | offset of the data |
| 8 | 2 | width |
| 10 | 2 | height |
| 12 | 2 | bits of a pixel, 8 |
| 14 | 2 | number of frames |
| 16 | 4 | time for each frame in 1/1000 of a second |
| 20 | 8 | unknown |
| 28 | 4 | number of sound blocks at the start of the data, 0 without sound |
| 32 | 2 × (number of frames + 1) | size of each chunk, with its 4 letters |

**Sound.** If the number at offset 28 isn't 0, the data starts with that many blocks of 2,048 bytes of sound. After that, 8,192 bytes of chunks and 2,048 bytes of sound take turns. The sound can cut a chunk in two at any place. It has 8 bits without sign, one channel, 22,050 Hz.

**Chunks.** Each one starts at an even place in the file with 4 letters. Its size is in the table, except for `NULL`:

| Letters | Data |
|---|---|
| `PAL` and 0 | the palette, as many bytes as the size gives: red, green, blue up to 255 |
| `IMAG` | a full picture, plain |
| `LZIM` | a full picture, packed: unpacked size (4) and LZSS data |
| `FRM2` | changes |
| `LZF2` | changes, packed: unpacked size (4) and LZSS data |
| `NULL` | filler, not counted in the table. Its size follows (4 bytes) and includes these 8 bytes |

**LZSS:** the window has 4,096 bytes, filled with 0x20, and writing starts at place 4,078. A byte holds 8 flags, lowest bit first. Flag 1: a plain byte. Flag 0: two bytes A and B. Copy (B and 15) + 3 bytes from place A + (B >> 4) × 256 of the window.

**Changes:**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | number of rows at the top that stay as they were |
| 2 | 2 | number of rows with changes. 0: nothing changes |
| 4 | 2 | offset of the orders from the start of the changes |
| 6 | 2 | unknown |
| 8 | | pixels |

For each row the orders have a byte with the number of order bytes for this row, 0 if the row stays as it was. Then pairs of bytes: skip (this byte × 2 pixels), then n. If n is below 0x80, n × 2 plain pixels are taken from the pixel list. Otherwise two pixels are taken from it and written 256 − n times. If the number of order bytes is odd, one more byte follows without a use.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Genesia>
- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2)
