---
id: bmw-tis-itw
name: "BMW TIS picture (ITW)"
also_known_as: ["ITW", "ITW_"]
kinds: ["raster"]
extensions: ["itw"]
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

# BMW TIS picture (ITW)

The drawings of BMW's Technical Information System (TIS), the workshop manual on disc: exploded views, wiring diagrams and the like in 256 greys. A file is packed in one of two quite different ways, by a wavelet method with loss or by Huffman codes and runs.

## How to recognise it

The first four bytes are `ITW_`. All numbers of the header have the high byte first.

## Versions and variants

| Version | What changed | Source |
| --- | --- | --- |
| 0100h, kind 0300h | wavelet packing, with loss | [description](https://github.com/emdzej/itw-decoder/blob/90e95928c499b68702b347215593f0954b84c9ea/docs/HOW_IT_WORKS.md) |
| 0200h, kind 0400h | Huffman codes and runs | [description](https://github.com/emdzej/itw-decoder/blob/90e95928c499b68702b347215593f0954b84c9ea/docs/HOW_IT_WORKS.md) |

## What opens it

| Program | What it does |
|---|---|
| itw-decoder | converts both kinds to PNG; the source is public, its licence allows non-commercial use only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [How the format works](https://github.com/emdzej/itw-decoder/blob/90e95928c499b68702b347215593f0954b84c9ea/docs/HOW_IT_WORKS.md): both packings step by step, worked out from the program `tis.exe`.
- [Decoder for kind 0300h](https://github.com/emdzej/itw-decoder/blob/90e95928c499b68702b347215593f0954b84c9ea/src/decode0300.ts) and [for kind 0400h](https://github.com/emdzej/itw-decoder/blob/90e95928c499b68702b347215593f0954b84c9ea/src/decode0400.ts): the same as code, with the tables.

## Samples

None recorded yet.

## Original software

Not found. The titles on archive.org have only a copy of the manual for the E36 turned into web pages, without the program.

## Related formats

None known.

## Technical specification

**Header.** Seven numbers of 2 bytes, high byte first:

| Offset | Meaning |
| --- | --- |
| 0 | `IT` |
| 2 | `W_` |
| 4 | Version: 0100h or 0200h |
| 6 | Width |
| 8 | Height |
| 10 | Bits per pixel, always 8 |
| 12 | Kind: 0300h or 0400h |

The packed data begin at byte 14. The result is one grey byte per pixel, row by row from the top left. In both kinds, streams of bits are read from the lowest bit of each byte.

**Kind 0400h.** One byte N, then N bytes with the grey values that occur (the list). Then two packed streams, B and C, each after its length in 4 bytes, high byte first. Each stream holds:

1. the number of symbols, 4 bytes, low byte first
2. 8 bytes per symbol: the symbol, 3 bytes not used, and its weight as a little-endian 32-bit float
3. the number of bits that follow, 4 bytes, low byte first
4. the bits

The Huffman tree is not stored. It is built by joining the two lightest nodes again and again; the lighter one becomes branch 0, the other branch 1. The sums must be rounded to 32-bit floats, or some trees come out wrong.

The unpacked stream B is read byte by byte:

- A value b below N + 8 is a run. Its grey value is entry b − 8 of the list, and its length is 2<sup>c</sup> pixels, where c is the next byte of stream C.
- A value b of N + 8 or more is one pixel, entry b − N − 8 of the list.

Entries count from 0. If the runs end a little early, the rest of the picture is 0.

**Kind 0300h.** The length of the data in 4 bytes, high byte first, then three single bytes: version, number of levels (3 or 4) and filter. Filter 0 is the CDF 9/7 wavelet, which the author of the description never met in a file. Filter 1 is a pair of 7 and 5 taps, all multiplied by √2; the description lists them.

At each level the width and height are halved, the larger half going to the low part when the number is odd. The bands are stored in this order: HL and LH of the first (finest) level, then HL, LH and HH of each further level, and last the LL band of the deepest level. That makes 11 bands before LL with four levels and 8 with three. The HH band of the first level isn't stored and counts as zero.

Before the bands come:

1. one bit per band for the direction of its blocks (0 across, 1 down), filled up to whole bytes
2. three numbers per band, 2 bytes each, high byte first: steps S, scale and offset; the last two are signed and divided by 32
3. two numbers of 2 bytes, high byte first, for the range of the LL band

Then the bands. The values of a band come in blocks of 8 for the first level, 4 for the second, 2 for the third and 1 for the fourth. Packed parts have their length in 2 bytes, high byte first, and are zlib streams.

*Blocks of 8, 4 and 2.* The first zlib stream has one byte per block: the sum of the absolute values in the block. If the version byte is 0, only the low 7 bits are the sum. After the stream, not packed, come 4 extra bits e for each block whose bit 7 is set, filled up to whole bytes at the end. For all other blocks e is 0. The second zlib stream has one code per block. Its number of bits comes from a table by block size and sum; the code is the position of the block in a fixed listing of all signed blocks with that sum (Fischer's method for pyramid vector codes). The sign, the listing order and the table are in the description. Every value is multiplied by scale ÷ S × offset ÷ ((16 − e) ÷ 16).

The values of one block lie two pixels apart, and the next block fills the gaps between them. With direction 0 the blocks lie along the rows: a pair of blocks covers 16, 8 or 4 pixels of a row, then the pair in the next row follows. With direction 1 rows and columns change places.

*Blocks of 1.* One zlib stream with one code per value, column by column. A code has the bits needed for 2S + 1 different values, rounded up to whole bytes. The value is (code mod (2S + 1) − S) × scale ÷ S × offset.

*LL band.* One byte p per value, not packed, column by column. With A and B for the two numbers of the range, the lowest value is B − A and the highest is A; p = 0 stands for the lowest and p = 254 (or 255) for the highest, with even steps between.

The picture is put together from the deepest level up, at each level first the columns and then the rows. Values are cut off to whole numbers, not rounded, and limited to 0–255.

## Open questions and notes

- The written description calls the two range numbers "min" and "max". The code and its worked example show that the first is the highest value and the second is the highest plus the lowest.
- The stored length can be larger than the file; the decoder lets up to 512 bytes be missing.
- One code search found no other reader.

## Sources

- Date: no source
- [How the format works](https://github.com/emdzej/itw-decoder/blob/90e95928c499b68702b347215593f0954b84c9ea/docs/HOW_IT_WORKS.md)
- [Decoder for kind 0300h](https://github.com/emdzej/itw-decoder/blob/90e95928c499b68702b347215593f0954b84c9ea/src/decode0300.ts)
- [for kind 0400h](https://github.com/emdzej/itw-decoder/blob/90e95928c499b68702b347215593f0954b84c9ea/src/decode0400.ts)
