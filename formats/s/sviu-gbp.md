---
id: sviu-gbp
name: "SVIU GBP picture"
also_known_as: ["GYBP"]
kinds: ["raster"]
extensions: ["gbp"]
mime_types: []
platforms: ["Windows"]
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
needs: ["date", "samples", "documentation", "original software"]
---

# SVIU GBP picture

A packed picture with 24 or 32 bits per pixel, for the Japanese visual novel engine that GARbro calls SVIU System. Its colours are stored as separate planes, and its header is scrambled with a key at the end of the file.

## How to recognise it

The file starts with `GYBP`.

## Versions and variants

| Method | Packing |
|---|---|
| 1 | copies from the last 4,096 bytes of the plane, then differences |
| 2 | LZSS with a window, then differences |
| 3 | blocks of 8 by 8 pixels in one value, and LZSS for the rest |

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows all three methods |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageGBP.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Sviu/ImageGBP.cs): the header, the key and the three methods

## Samples

None recorded yet.

## Original software

Not found. GARbro names one game with the engine, Fall in Love. It was looked for by name in the titles of archive.org.

## Related formats

- [CMVS engine picture PB3](../c/cvns-pb3.md): a close relative, with the key at the end of the file, a table of parts per channel and the same block method
- [SVIU KBP picture](../s/sviu-kbp.md): a plain picture of the same engine

## Technical specification

Numbers have the low byte first.

**Key.** The last 19 bytes of the file unscramble the header bytes from 0x04 to 0x13. First each byte at an even offset is XORed with key byte 16, and each byte at an odd offset with key byte 17. Then the first 16 key bytes are subtracted, one from each header byte. The last key byte isn't used.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | `GYBP` |
| 0x04 | 4 | place of the flags part |
| 0x08 | 4 | place of the data part |
| 0x0C | 2 | method: 1, 2 or 3 |
| 0x0E | 2 | width |
| 0x10 | 2 | height |
| 0x12 | 2 | bits per pixel: 24 or 32 |
| 0x14 | 4 | a checksum of the scrambled data, by a comment in GARbro |

The flags part and the data part both start with one 4-byte length for each channel. The bytes of the channels follow in the same order: blue, green, red and, with 32 bits, alpha. Each channel is a plane with the top row first.

**Method 1.** Flags are read from the highest bit. 0 is a plain byte. 1 is a copy given by two bytes: the low 4 bits plus 3 are the length, and the upper 12 bits plus 1 are the distance back, so 1 is the byte just before.

**Method 2.** LZSS with a window of 4,096 bytes, filled with zeroes, with writing started at 0xFEE. Flags are read from the highest bit, and here 1 is a copy. The upper 12 bits of its two bytes are the place in the window, and the low 4 bits plus 3 are the length.

After methods 1 and 2, every byte is the difference from the byte before it, through the whole plane. The alpha plane isn't packed that way: it is a list of plain bytes, and after each 0 or 255 comes one byte with the number of times to repeat it.

**Method 3.** The flags part of each channel, alpha too, starts with three 4-byte numbers: the length of the block bits, the length of the block bytes and the length of the plain bytes after unpacking. The block bits, the block bytes and the LZSS flags follow. The plane is cut into blocks of 8 by 8 pixels, smaller at the right and bottom edges. For each block one bit, from the highest, says where its pixels come from: with 1 the whole block has one value from the block bytes, with 0 the pixels are the next plain bytes, row by row. The plain bytes are packed as in method 2. There are no differences.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [GARbro, `ImageGBP.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Sviu/ImageGBP.cs)
