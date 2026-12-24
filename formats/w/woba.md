---
id: woba
name: "WOBA"
also_known_as: ["Wrath of Bill Atkinson"]
kinds: ["raster"]
extensions: []
mime_types: []
platforms: ["Classic Mac OS"]
developers: ["Bill Atkinson", "Apple"]
first_released: "1987"
date_basis: "estimate, with a sourced limit of >=1987"
registry_ids:
  just_solve: "WOBA"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "versions", "samples"]
---

# WOBA

Black-and-white pictures inside HyperCard stacks on the Macintosh, packed by a method of Bill Atkinson's. The format had no name; people who worked it out much later called it "Wrath of Bill Atkinson".

## How to recognise it

The pictures are in blocks of type `BMAP` inside a HyperCard stack. The type is at byte 4 of the block. They are not found as separate files, unless someone took them out of a stack.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| stackimport (C++, open source) | saves the pictures as PBM |
| hypercard4net (C#, open source) | saves the pictures as PNG and can draw simple cards |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Notes: reverse-engineered HyperCard stack format
- [The Definitive Guide to the HyperCard Stack File Format](https://www.kreativekorp.com/swdownload/wildfire/HC%20FILE%20FORMAT%202010.TXT), worked out from files

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [MacPaint](../m/macpaint.md): another black-and-white format from the early Macintosh
- [HyperCard stack](../h/hypercard-stack.md): the file that the pictures come from

## Technical specification

From the readers linked below, which agree. Numbers have the high byte first.

- A block has a header with the size of the card, the frames of the mask and of the picture, and the sizes of both. The packed mask and the packed picture follow.
- The left and right edges are moved outwards to a multiple of 32 pixels before unpacking.
- The data is a row of instructions. One byte can stand for a whole white or black line, for a line filled with one repeated byte, or for a copy of one of the last three lines.
- Other instructions give some zero bytes and then some plain bytes, until the line is full.
- Some instructions switch on a further step: each line is then combined by XOR with a shifted copy of itself, or with a line above it.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 + 4 | size of the block, `BMAP` |
| 8 | 4 | number of the block |
| 24 | 4 × 2 | frame of the card: top, left, bottom, right |
| 32 | 4 × 2 | frame of the mask |
| 40 | 4 × 2 | frame of the picture |
| 56 | 4 | size of the mask, or 0 |
| 60 | 4 | size of the picture |
| 64 | | the mask, then the picture |

A 1 bit is black, and the highest bit is on the left. Without mask data but with a mask frame, the mask is that whole rectangle.

| Byte (hex) | Meaning |
|---|---|
| 00 to 7F | the lower 4 bits are a number of zero bytes; then come as many plain bytes as the upper 4 say |
| 80 | a whole plain line follows |
| 81, 82 | a white line, a black line |
| 83 | a line filled with the byte that follows |
| 84 | a line filled with the byte last used for a line with the same number modulo 8 |
| 85, 86, 87 | the line 1, 2 or 3 above |
| 88 to 8F | set dx and dy: 16, 0; 0, 0; 0, 1; 0, 2; 1, 0; 1, 1; 2, 2; 8, 0 |
| A0 to BF | do the next instruction as many times as the lower 5 bits say |
| C0 to DF | 8 × the lower 5 bits plain bytes |
| E0 to FF | 16 × the lower 5 bits zero bytes |

For 84, the bytes at the start are AA for even line numbers and 55 for odd ones. A line made with 00 to 7F or C0 to FF is finished when it is full. Only such lines go through the further step, which has two parts:

1. If dx isn't 0, the line is combined with itself, moved right by dx pixels, then with itself moved by 2 × dx, and so on over the whole width.
2. If dy isn't 0, the result is combined with the finished line dy above.

dx and dy start at 0 and stay until they are set again.

## Open questions and notes

- The date is a limit: HyperCard came out on 11 August 1987.

## Sources

- [hypercard4net: `Woba.cs`](https://github.com/giawa/hypercard4net/blob/d3dc9788956c1841748494a5da1abc837a1db3ee/HyperCard/Woba.cs)
- [stackimport: `woba.cpp`](https://github.com/uliwitness/stackimport/blob/878664b2122abc1caec25b5f71d2222574f4f3c8/woba.cpp)

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/WOBA), CC0
- <https://github.com/uliwitness/stackimport>
- <https://github.com/giawa/hypercard4net>
- <https://www.kreativekorp.com/swdownload/wildfire/HC%20FILE%20FORMAT%202010.TXT>
- [Wikipedia: HyperCard](https://en.wikipedia.org/wiki/HyperCard)
