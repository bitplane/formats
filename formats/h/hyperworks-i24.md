---
id: hyperworks-i24
name: "HyperWorks I24 picture"
also_known_as: ["I24A"]
kinds: ["raster"]
extensions: ["i24"]
mime_types: []
platforms: ["Windows"]
developers: ["HyperWorks"]
first_released: "<=1997"
date_basis: "sourced limit: the year of the game"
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

# HyperWorks I24 picture

A picture in full colour from HyperWorks. Every pixel is stored as a small difference from one of its neighbours, or copied. Three Huffman codes do the packing.

## How to recognise it

The file starts with `I24A` or `I24 ` (with a space), and offset 0x10 holds 24.

## Versions and variants

`I24A` and `I24 ` differ in one step of the packing, see the specification.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows both kinds |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageI24.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/HyperWorks/ImageI24.cs): header and packing

## Samples

None recorded yet.

## Original software

Not found: archive.org was searched for Winter Kiss (Ucom, 1997) and Ace of Spades 2 (Love Gun, 1998), the games that GARbro names.

## Related formats

- [HyperWorks G picture](../h/hyperworks-g.md): the format of the same maker for 16 colours

## Technical specification

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | `I24A` or `I24 ` |
| 0x04 | 8 | not known |
| 0x0C | 2 | width, low byte first |
| 0x0E | 2 | height, low byte first |
| 0x10 | 2 | 24 |
| 0x12 | 6 | not known |
| 0x18 | | packed pixels |

The bits are read from the highest one of each byte.

**Numbers in the tables.** Count the zeros before the first 1. No zeros = 0. With n zeros, n more bits follow, and the value is 2^n + these bits.

**Tables.** The items come in blocks of 16,384. Each block starts with three code tables: for colours (342 symbols), places (11 symbols) and large differences (251 symbols). A table is stored as:

1. A number N. With 0 or 1 the table is empty.
2. 3 bits: the width w of the lengths that follow.
3. Entries, starting with symbol 0, until N − 1 lengths have been read. Bit 1: the next w bits are the length of this symbol's code. Bit 0: a number follows, and that many symbols have no code; 0 stands for one symbol. These entries don't count towards the N − 1.

The codes are given out from 0 upwards, the short ones first. Symbols with the same length follow in the order of their numbers.

**Pixels.** Each item is a colour symbol, then a place symbol. The place symbol is a position in a list of 11 places. At the start the list is (the first number counts pixels to the right, the second counts rows up):

−1, 0; 0, 1; 1, 1; −1, 1; 2, 1; −2, 1; −2, 0; 0, 2; 1, 2; −1, 2; −3, 0

After use, `I24A` moves the place to the front of the list. `I24 ` only swaps it with the place before it. The list isn't reset at a new block.

- Colour symbol 216 or more: copy pixels from the place. Their number is the symbol − 214.
- Colour symbol below 216: it is 36 × r + 6 × g + b, with r, g and b from 0 to 5. Each stands for a difference of −3 to 2. For −3, a symbol of the third table follows, and the difference is this symbol + 3, taken as a signed byte. Red is done first, then green and blue. The new value is the value at the place less the difference.

Rows above the picture count as 0. The top row comes first.

## Open questions and notes

- The year is that of the oldest game named in the source of GARbro.
- A search of public code found only ports of this reader.

## Sources

- [GARbro, `ImageI24.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/HyperWorks/ImageI24.cs)
