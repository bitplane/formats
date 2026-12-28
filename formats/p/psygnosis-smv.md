---
id: psygnosis-smv
name: "SMV video (Psygnosis)"
also_known_as: ["WipEout video"]
kinds: ["animation"]
extensions: ["smv"]
mime_types: []
platforms: ["DOS", "Windows"]
developers: ["Psygnosis"]
first_released: "<=1995"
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

# SMV video (Psygnosis)

Videos with 256 colours from the racing game WipEout (1995). The picture is cut into squares of 16 × 16 pixels, and each square has up to 16 colours of its own.

## How to recognise it

The file starts with the letters `ST`. The numbers at offsets 8 and 10 are 16.

## Versions and variants

The byte at offset 18 names the way the pixels are stored, from 0 to 3. The reader knows how 0, 1 and 2 work.

## What opens it

| Program | What it does |
|---|---|
| [NihAV Game Tool](https://nihav.org/game_tool.html) | turns the file into an AVI or a series of pictures; kind 3 isn't done |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2), files `src/input/decoders/smv.rs` and `FORMATS.md`

## Samples

None recorded yet.

## Original software

- [WipEout Demo](https://archive.org/details/WIPEOUTDemo) (DOS, 1995)
- [WipEout](https://archive.org/details/msdos_WipEout_1995) (DOS, 1995)
- [Wipeout 1.0](https://archive.org/details/wipeout-v1.0-ati-bundle-1996-psygnosis-cd) (edition for ATI graphics cards, 1996)
- [WipEout 1.0.0.11](https://archive.org/details/wipeout_jp_1996_win) (Windows, Japanese edition by GameBank, 1996)

The file lists that could be read name no `.SMV` file.

## Related formats

None known.

## Technical specification

Numbers have 2 bytes, low byte first, if nothing else is said. The file is a row of parts: two letters, the size of the data, and the data.

| Letters | Meaning |
|---|---|
| `ST` | header, the first part |
| `GP` | palette: red, green and blue from 0 to 63 for each colour, from colour 0 on |
| `MU` | sound: 1321 samples with 8 bits and no sign, one channel. If the size isn't 1321 they are packed, always in the way of kind 0 |
| `FR` | a frame |
| `FE` | end of the video |

**Header**, counted from the start of the file:

| Offset | Size | Meaning |
|---|---|---|
| 4 | 2 | width, a multiple of 16 and 320 at most |
| 6 | 2 | height, a multiple of 16 and 240 at most |
| 8 | 2 | width of a square, 16 |
| 10 | 2 | height of a square, 16 |
| 12 | 2 | number of frames |
| 14 | 2 | number of colours |
| 16 | 2 | a number that isn't 0; the reader calls it an offset but doesn't use it |
| 18 | 1 | kind of the frames; missing if the header is only 14 bytes long, and then it is 0 |

**Packing:** single bits and whole bytes are mixed. When a bit is needed and none is left, a byte is taken from the data and its bits are used from the top one down. Whole bytes are always the next ones of the data.

- bit 0: one plain byte
- bit 1: a copy. First the distance:
  - bit 0: one byte d
  - bit 1: the upper bits (2 bits in kind 0, 3 bits in kinds 1 and 2), then a byte with the lower 8 bits, together d

  In kind 0 the distance is (d + 1) × 2, in the others d + 1. Then the length in bytes:

| Bits | Length |
|---|---|
| 0 | 2 |
| 10x | 3 + x |
| 110x | 5 + x |
| 1110 | 7 |
| 1111 and a byte n | n + 7; n = 0 ends the data |

**Kinds 0 and 1:** first 16 colours for each square, then 128 bytes for each square: 8 bytes for a row, 2 pixels in a byte, the left one in the upper 4 bits. They pick one of the 16 colours. Squares go from left to right and from top to bottom.

**Kind 2:** first the 16 colours of the squares in the same order. Then the picture is cut into 8 fields, two side by side and four from top to bottom. For each field, one after another, the squares follow with 64 bytes each: one byte for 2 × 2 pixels. At the end there is a table of 256 entries for each field. The byte picks an entry of 2 bytes, high byte first, with four numbers of 4 bits: upper left, upper right, lower left and lower right pixel. These pick one of the 16 colours of the square.

## Open questions and notes

- The sound is played at 15,862 samples a second and the video at 12 frames a second. Both numbers come from the reader, not from the file.
- This rests on one reader. No search for a second one was made.

## Sources

- Date: <https://en.wikipedia.org/wiki/Wipeout_(video_game)>
- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2)
