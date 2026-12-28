---
id: shadowcaster-film
name: "ShadowCaster film"
also_known_as: ["Origin SC cutscene"]
kinds: ["animation"]
extensions: []
mime_types: []
platforms: ["DOS"]
developers: ["Origin", "Raven Software"]
first_released: "<=1994"
date_basis: "sourced limit: the year of the CD version"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "extension"]
---

# ShadowCaster film

The films of the CD version of the role-playing game ShadowCaster. A file is a list of commands: draw, change rows, set colours, fade, wait.

## How to recognise it

The file starts with the bytes 05 01, then width, height and a time of 2 bytes each. The commands start at 0x40.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [NihAV Game Tool](https://nihav.org/game_tool.html) | converts it, without sound |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2), files `src/input/decoders/scaster.rs` and `src/input/util/lzss.rs`: a reader

## Samples

- `INTRO.DAT`, `GOLEM.DAT`, `WOLF.DAT` and seven more in `SCAST/SCASTCD` of `1ShadowCaster_CD_Video_Eng.rar` in [this item](https://archive.org/details/ShadowCasterEngJap), dated 16 February 1994. The uploader calls the archive the video of the CD; the files themselves were not checked

## Original software

- [ShadowCaster CD](https://archive.org/details/shadowcaster-cd), DOS: the disc
- [ShadowCaster, English and Japanese](https://archive.org/details/ShadowCasterEngJap): two disc images whose names give 16 February 1994 and 10 February 1995, and a set of the files alone

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | 0x105 |
| 2 | 2 | width, up to 320 |
| 4 | 2 | height, up to 200 |
| 6 | 2 | time of a frame in 70ths of a second |
| 8 | 56 | not used by the reader |

From 0x40 on come the commands: number (2 bytes), size of the data (4 bytes), data.

| Command | Data |
|---|---|
| 1 | a rectangle, see below |
| 2 | changed rows |
| 3 | a whole picture of 320 × 200 |
| 4 | a palette is stored, not yet shown |
| 0x15 | numbers of buffers; the first byte is how many follow |
| 0x16 | number of the stored palette to show (1 byte) |
| 0x19 | show the picture this many times more (1 byte) |
| 0x20 | clear the picture and the palette |
| 0x21 | fade in. The byte is the number of the palette; 0 leaves the colours as they are |
| 0x22 | fade out to black (1 byte) |
| 0x10, 0x12, 0x14 | probably for the CD and the music |
| 0x11, 0x13, 0x17, 0x18, 0x23 | not known |

The commands 1, 2 and 3 each end a frame.

**Rectangle (1):** number of a buffer (1 byte), left column, top row, width, height (2 bytes each). Then runs, for each row by itself, until the width is reached. A step is a number with a sign (1 byte): 0 and below means that −step plain pixels follow, above 0 that so many pixels get the colour that follows.

**Changed rows (2):** a number of 4 bytes:

- 0xFFFFFFFF: the plain data follow
- 0: no change
- otherwise the size of the unpacked data. They are packed with LZSS, and after them stand 4 more bytes that the reader leaves out

The data: number of a buffer (1 byte), first row (2), number of rows (2). For each row a byte n follows. The low 7 bits are the number of pieces. With the highest bit the column starts at 256, otherwise at 0. For each piece: columns to go on (1 byte), number of steps (1 byte), and the steps as above. The column goes on from the end of the piece before.

**Whole picture (3):** a number of 4 bytes. If it is 64,000, the plain pixels follow. Otherwise it is the size of the packed data, which follow. The reader's remark says that this command is untested.

**Palette (4):** its number (1 byte), number of pieces (1), and for each piece: colours to leave out from the end of the last piece (1), number of colours (1, 0 = 256), red, green, blue up to 63.

**LZSS.** The window has 4096 bytes, filled with 0x20, and writing starts at 4078. A byte holds eight flags, the lowest first. 1 = one plain byte. 0 = two bytes a and b: place in the window a + (b >> 4) × 256, length (b & 15) + 3.

## Open questions and notes

- This rests on one reader. No search for a second one was made.

## Sources

- Date: <https://en.wikipedia.org/wiki/ShadowCaster>
- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2)
