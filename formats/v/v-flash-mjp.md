---
id: v-flash-mjp
name: "V.Flash MJP film"
also_known_as: ["MIAV", "MJP"]
kinds: ["video"]
extensions: ["mjp"]
mime_types: []
platforms: ["VTech V.Flash"]
developers: ["VTech"]
first_released: "<=2006"
date_basis: "sourced limit: the year of the console"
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

# V.Flash MJP film

Films on the discs of the V.Flash, a console for children by VTech. The file is a row of blocks for pictures and sound, named as in AVI. The pictures are JPEG with a few changes, so usual readers can't open them.

## How to recognise it

`MIAV` at the start.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [flashem-libretro](https://github.com/WizzardSK/flashem-libretro) | emulator of the console (C, made with the help of AI); plays the films |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- MultimediaWiki, [MJP](https://wiki.multimedia.cx/index.php?title=MJP): description of the blocks
- flashem-libretro, [`mjp_hle.c`](https://github.com/WizzardSK/flashem-libretro/blob/e953bdfd0ddcc8acadb363ac3395c4e656883cc0/src/mjp_hle.c): reader of the pictures

## Samples

- <http://samples.mplayerhq.hu/game-formats/vdisc/>

## Original software

- The Amazing Spider-Man: Countdown To Doom, for the V.Flash

## Related formats

- [V.Flash PTX](../v/v-flash-ptx.md) is the picture file of the same discs

## Technical specification

**Head** (64 bytes):

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 4 | `MIAV` |
| 4 | 4 | size of this head, 64 |
| 8 | 8 | size of all that follows the head |
| 16 | 4 | number of pictures |
| 20 | 2 | pictures in a second |
| 22 | 2 | unknown, always 5 |
| 24 | 2 | width |
| 26 | 2 | height |
| 28 | 36 | 0 |

**Block:** name (4), time counted in pictures (4), size of the data without these 12 bytes (4), data.

| Name | Data |
| --- | --- |
| `00dc` | a picture |
| `01wb`, `02wb` | sound, one of two tracks |

The head doesn't tell how many tracks there are. The known files have these three. A block of sound has 1470 bytes there, at 15 pictures in a second. It seems to be 11,025 samples in a second with one channel, low byte first.

**Pictures.** JPEG (baseline, Huffman) with these differences:

- In every 2 bytes the places are swapped.
- Only the first picture of the file has the tables: it begins with FF D8 and has the quantisation and Huffman tables. All later pictures begin with FF DA, the head of the coded data, and use the same tables.
- In the coded data no 00 stands after a byte FF, as it does in usual JPEG.
- There is no FF D9 at the end.

The colour has half the width and height of the brightness (4:2:0). Each group of 16 × 16 pixels has four blocks of brightness, then one each for Cb and Cr. The first value of a block is stored as the difference from the block before, and this starts at 0 again in each picture. flashem-libretro takes only films with a width and height that can be divided by 16.

## Open questions and notes

- The description doesn't state the byte order of the numbers. For the sound it says low byte first.
- The two sources disagree about the sound. The wiki takes it as plain 16-bit values, which fits its size: 735 values at 15 pictures in a second are 11,025 in a second. A remark in flashem-libretro calls it IMA ADPCM. How the console plays it wasn't followed there.
- The wiki gives the extension `ptx`. The discs described on the blog of the same project have the films as `.mjp` and still pictures as `.ptx`.
- flashem-libretro says that its way of reading the pictures was worked out by another person and compared with the output of the console's own program. The differences were at most one step of brightness.
- A second file there, `mjp_extract.c`, looks for whole JPEG files between FF D8 and FF D9. By the description above that can't find more than the first picture.

## Sources

- Date: <https://en.wikipedia.org/wiki/V.Flash>
- [MJP](https://wiki.multimedia.cx/index.php?title=MJP)
- [`mjp_hle.c`](https://github.com/WizzardSK/flashem-libretro/blob/e953bdfd0ddcc8acadb363ac3395c4e656883cc0/src/mjp_hle.c)
- [`mjp_extract.c`](https://github.com/WizzardSK/flashem-libretro/blob/e953bdfd0ddcc8acadb363ac3395c4e656883cc0/src/mjp_extract.c)
- [V.Disc Analysis](https://multimedia.cx/eggs/?p=371)
