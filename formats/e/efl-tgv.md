---
id: efl-tgv
name: "TGV (EFL texture)"
also_known_as: ["TGV1"]
kinds: ["texture"]
extensions: ["tgv"]
mime_types: []
platforms: ["Linux", "Unix", "Windows", "macOS"]
developers: ["Enlightenment project"]
first_released: "<=2015"
date_basis: "sourced limit: the [reader in the Emile library](https://github.com/Enlightenment/efl/commits/7e1359b1aad956d247c29ffa25e7276cb2a51082/src/lib/emile/emile_image.c) dates from 2015-03-17"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["a sample", "the year of the first version"]
---

# TGV (EFL texture)

TGV holds a picture in the packed form that graphics chips read directly. The Enlightenment libraries use it for the pictures in themes and also as a file of its own. The picture is cut into large blocks that can be unpacked one by one, so that a part of a very large picture can be shown.

## How to recognise it

The first four bytes are the letters `TGV1`.

## Versions and variants

Byte 5 tells the kind of packing: ETC1, ETC2 without or with opacity, or ETC1 with the opacity as a second picture.

## What opens it

| Program | What it does |
|---|---|
| [Emile](https://github.com/Enlightenment/efl/blob/7e1359b1aad956d247c29ffa25e7276cb2a51082/src/lib/emile/emile_image.c) (C), part of the EFL | reads |
| [Eet](https://github.com/Enlightenment/efl/blob/7e1359b1aad956d247c29ffa25e7276cb2a51082/src/lib/eet/eet_image.c) (C), part of the EFL | writes, as an entry of an archive |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Source of the reader](https://github.com/Enlightenment/efl/blob/7e1359b1aad956d247c29ffa25e7276cb2a51082/src/lib/emile/emile_image.c), with a short description in a comment
- [Source of the writer](https://github.com/Enlightenment/efl/blob/7e1359b1aad956d247c29ffa25e7276cb2a51082/src/lib/eet/eet_image.c)

## Samples

None recorded yet.

## Original software

The [Enlightenment Foundation Libraries](https://github.com/Enlightenment/efl).

## Related formats

- [Eet archive](../e/eet-archive.md) and [Edje theme](../e/edje-theme.md), in which such pictures are found
- [Electronic Arts TGV](../e/electronic-arts-tgv.md) and [Eugen Systems texture (.tgv)](../e/eugen-tgv.md) share the ending, but nothing else

## Technical specification

**Header** (16 bytes)

| Offset | Size | Contents |
|---|---|---|
| 0 | 4 | `TGV1` |
| 4 | 1 | size of a block: 4 × 2^k pixels, with k for the width in the low four bits and for the height in the high four bits |
| 5 | 1 | 0 ETC1, 1 ETC2 RGB, 2 ETC2 RGBA, 3 ETC1 with a second picture for the opacity |
| 6 | 1 | bit 0: blocks are packed with LZ4. Bit 1: there is only one block. Bit 2: colours are not multiplied with the opacity |
| 7 | 1 | not used |
| 8 | 4 | width, high byte first |
| 12 | 4 | height, high byte first |

**Border.** One more row or column is stored on each side of the picture. It repeats the pixels at the edge. So the stored picture is width + 2 by height + 2, and the first pixel of the real picture is at (1, 1) in it. The blocks at the right and the bottom are filled up.

**Blocks.** They go from left to right and from top to bottom. Each starts with its length. The length has 7 bits in each byte, lowest bits first, and the top bit says that another byte follows. With LZ4 the data has to be unpacked. Otherwise the length must be just the size of the unpacked block.

Inside a block lie the small squares of 4 × 4 pixels, row by row from the top left. Each has 8 bytes for ETC1 and ETC2 RGB, and 16 bytes for ETC2 RGBA.

If there is only one block, it covers the whole stored picture. Its width and height are rounded up to multiples of 4.

**Kind 3.** After the last block comes a second set of blocks with the same sizes. It is an ETC1 picture in grey. Its green value is the opacity.

## Open questions and notes

- The comment in the source differs from the code in some places. It speaks of "lzma" where the code uses LZ4, and of two bytes with options where the code uses one.
- The packing within a square of 4 × 4 pixels (ETC1, ETC2, EAC) is a standard of its own and not repeated here.
- Bit 2 is looked at only for kind 3.

## Sources

- [Source of the reader](https://github.com/Enlightenment/efl/blob/7e1359b1aad956d247c29ffa25e7276cb2a51082/src/lib/emile/emile_image.c)
- [Source of the writer](https://github.com/Enlightenment/efl/blob/7e1359b1aad956d247c29ffa25e7276cb2a51082/src/lib/eet/eet_image.c)
