---
id: flk-lzw-film
name: "FLK film"
also_known_as: []
kinds: ["animation"]
extensions: ["flk"]
mime_types: []
platforms: []
developers: []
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
needs: ["date", "developer", "platform", "samples", "original software"]
---

# FLK film

Films with 256 colours out of 32,768 and sound. The colours of the pixels are packed with LZW, and a second list says where they go. The reader calls the format only by its file ending and doesn't say which program it comes from.

## How to recognise it

There is no signature. The number at offset 16 is 64 times the number at offset 0.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [NihAV Game Tool](https://nihav.org/game_tool.html) | turns the film into an AVI or a series of pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2), file `src/input/decoders/flk.rs`
- [Note by the reader's author](https://codecs.multimedia.cx/2025/12/these-weeks-in-na_game_tool/), December 2025: the format is apparently Italian and has animations laid over something else as well as films

## Samples

None recorded yet.

## Original software

Not found. The reader's author names no game in his blog, and a search of archive.org on 28 December 2026 gave nothing.

## Related formats

None known.

## Technical specification

Numbers have the low byte first. The file has one or more parts, one after the other. Each part:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | number of frames |
| 4 | 4 | size of the part without these 52 bytes |
| 8 | 4 | width |
| 12 | 4 | height |
| 16 | 4 | size of the table: number of frames × 64 |
| 20 | 12 | unknown |
| 32 | 4 | size of the unpacked colours, below 1,048,576 |
| 36 | 16 | unknown |
| 52 | | table of frames, 64 bytes each |
| | 512 | 256 colours, 2 bytes each: 5 bits red, green and blue, red highest. In some files the end of the palette is missing |
| | | data of the frames |

Record of a frame. The offsets count from the place 52 bytes after the start of the part:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 8 | unknown |
| 8 | 4 | offset of the orders |
| 12 | 4 | size of the orders |
| 16 | 8 | unknown |
| 24 | 4 | offset of the packed colours |
| 28 | 4 | size of the packed colours |
| 32 | 4 | offset of the sound |
| 36 | 4 | size of the sound: 0 or 1,838 |
| 40 | 4 | end of the data of this frame |
| 44 | 8 | left, top, right and bottom edge of the change, 2 bytes each. The reader doesn't use them |
| 52 | 12 | unknown |

**Colours (LZW):** codes are read from the lowest bit on and start with 9 bits. 256 empties the table, 257 is the end, new entries start at 258. The data begins with code 256. The first code after an emptying is a plain byte and makes no entry. Each later code makes one: the text of the code before and the first byte of the present one. As soon as the next free entry is 512, 1,024 or 2,048, codes are one bit wider, up to 12 bits. When entry 4,095 has been made, the table is emptied and the next code, which the reader takes with 9 bits, has to be 256 or 257.

If a frame has no packed colours, the ones of the frame before are used again, from their beginning.

**Orders.** If their size is 0, the colours simply fill the picture from the top left, row by row. Otherwise, for each row from the top:

| Byte | Meaning |
|---|---|
| 0x00–0x3F | plain: this many pixels take their colours from the list |
| 0x40–0x7F | run: the pixels all get the next colour of the list |
| 0x80–0xBF | background: the pixels show a picture from outside the file. The reader makes them black |
| 0xC1–0xFF | the pixels stay as they were |
| 0xC0 | end of the row; another byte follows |

The number of pixels is in the lower 5 bits. If bit 5 (0x20) is set, it is those 5 bits × 256 + the next byte. It is never 0.

The byte after 0xC0 is 0 if the next row follows, 255 at the end of the picture, or a number n of rows that stay as they were. If 0xC0 comes at the very start of a row, this row is the first of the n, otherwise they begin with the next row. Every row ends with 0xC0, also a full one. If the last row ended with another byte than 255, one more 0xC0 and 255 follow.

**Sound:** 16-bit samples with sign, one channel, 11,025 Hz. The first frame tells if the film has sound. 12 frames are shown in a second.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2)
