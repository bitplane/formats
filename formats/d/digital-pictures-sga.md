---
id: digital-pictures-sga
name: "Digital Pictures film (SGA)"
also_known_as: ["SGA"]
kinds: ["video", "game graphics, sprite or bitmap font"]
extensions: ["sga"]
mime_types: []
platforms: ["Sega CD", "Sega 32X"]
developers: ["Digital Pictures"]
first_released: "<=1992"
date_basis: "sourced limit: Night Trap for the Sega CD came out in 1992, [Wikipedia](https://en.wikipedia.org/wiki/Night_Trap)"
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

# Digital Pictures film (SGA)

The film format of the interactive films by Digital Pictures for the Sega CD. The pictures are made of tiles for the graphics chip of the Mega Drive.

## How to recognise it

There is no signature. The file is a row of pieces with the kinds in the table below. FFmpeg tests several of them.

## Versions and variants

- In sectors of 2048 bytes, with a number at the start of each
- Without sectors
- Kinds of picture from 0xC1 to 0xE7. PNGCrushCS knows of more kinds without a description: 0x81, 0xC2, 0xC4, 0xCA, 0xD1, 0xD4, 0xE8 and 0xE9

## What opens it

| Program | What it does |
|---|---|
| [FFmpeg](https://ffmpeg.org/) | plays and converts it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- FFmpeg, [`sga.c` of libavformat](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/sga.c) and [`sga.c` of libavcodec](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/sga.c): reader
- PNGCrushCS, [notes on SGA](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/Formats/Sga/SPEC.md): description of the pieces and sectors
- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2), file `src/input/archives/fcat.rs`: a reader of the archive

## Samples

None recorded yet.

## Original software

- [Night Trap](https://archive.org/details/nighttrap_segacd), for the Sega CD, with the version for the 32X

## Related formats

None known.

## Technical specification

Numbers have the high byte first.

**Archive.** Films can also lie together in a file that begins with `FCAT`. Here numbers have the **low** byte first: number of files (4), then for each file its name (14, filled up with 0), its place (4) and its end (4).

**Sectors.** Each sector of 2048 bytes can start with a number (2):

- 0: the whole sector is empty
- the highest bit is 1: this is no number but the start of a piece, and all 2048 bytes are data
- else: skip it. The other 2046 bytes are data

The data of all sectors is joined. Bytes 0 between two pieces are skipped. In files without sectors the pieces follow each other directly.

**Piece:**

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 1 | kind |
| 1 | 1 | stream |
| 2 | 2 | size of what follows |
| 4 | 4 | time |
| 8 | | see below |

**Sound** (0xA1, 0xA2, 0xA3, 0xAA): speed s (2), channels (1), 1 byte, samples of 8 bits. There are s × 12,500,000 / 786,432 samples in a second. A sample has a sign bit and 7 bits for the size, as the sound chip of the Sega CD wants them. FFmpeg shows as many pictures as there are pieces of sound: samples in a second divided by the size of the first piece, or 15 without sound.

**Picture** (0xC1, 0xC6 to 0xC9, 0xCB, 0xCD, 0xE7):

| Offset | Size | Meaning |
| --- | --- | --- |
| 8 | 1 | flags: 4 the palettes come after the tiles, 0x80 there is a map |
| 9 | 1 | number p of palettes, up to 4 |
| 10 | 1 | width in tiles |
| 11 | 1 | height in tiles |
| 12 | 2 | only with 0x80: number of tiles |

Then come these parts:

| Part | Size | When |
| --- | --- | --- |
| palettes | p × 18 | before or after the tiles, see the flags |
| tiles | number × 32 | always. Without a map there is one tile for each place |
| map | places × 2 | with 0x80 |
| palette numbers | places × b bits, b = (p + 1) / 2 rounded down | without a map and with 2 palettes or more |

**Palette:** 16 colours in 18 bytes. The bits are sorted by planes: red bit 0 of all 16 colours, red bit 1, red bit 2, then the same for green and blue. The first bit of each 16 belongs to colour 15, the last one to colour 0. A palette that isn't in the picture stays as it was.

**Tile:** 8 × 8 pixels, 4 bits each, the left pixel in the upper half. In the kinds 0xC8, 0xC9, 0xCB, 0xCD and 0xE7 the two pixels of each byte are swapped in every second row (rows 1, 3, 5 and 7).

**Entry of the map:** bits 0–8 number of the tile, counted from 1, bit 11 turned left to right, bit 12 turned upside down, bits 13–14 palette.

**Palette numbers:** bits from the highest one on, row by row, one number for each tile.

**Packing.** In 0xC1 the parts are plain. In 0xC6 to 0xCD everything after the head is packed as one piece. In 0xE7 three sizes (2 each) come after the head, then three parts. If the highest bit of a size is 1, the part is plain. The other bits are the size. What is left after them is plain too.

| Kind | s | a |
| --- | --- | --- |
| 0xC6, 0xC8 | 13 | 0 |
| 0xC7, 0xC9 | 13 | 1 |
| 0xCB, 0xCD, 0xE7 | 12 | 1 |

Read 16 flags (2 bytes), highest first:

- 0: copy 2 bytes
- 1: read a number v (2). If v is 0, all bytes that are left are copied as they are, and the part ends. Otherwise the upper bits v >> s plus a give the count of pairs, and the lower s bits the distance in bytes. Copy 2 × count bytes from that far back in what is unpacked. A distance of 0 counts as 1

## Open questions and notes

- The tool only names the archive "Digital Pictures FCAT". That the files in it are of this format is likely, but its source doesn't say so.
- FFmpeg shifts each 3-bit part of a colour to the top of a byte and fills the rest with a copy of its upper bits.
- PNGCrushCS describes a second way to use sectors: the upper 4 bits of the number at the start are the number of a piece, so that several pieces can overlap.

## Sources

- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2)
- Date: Night Trap for the Sega CD came out in 1992, [Wikipedia](https://en.wikipedia.org/wiki/Night_Trap)
- [`sga.c` of libavformat](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/sga.c)
- [`sga.c` of libavcodec](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/sga.c)
- [notes on SGA](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/Formats/Sga/SPEC.md)
