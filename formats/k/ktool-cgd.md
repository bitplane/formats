---
id: ktool-cgd
name: "KTool CGD picture"
also_known_as: ["CGD", "ktool210", "spiel100"]
kinds: ["raster"]
extensions: ["cgd"]
mime_types: []
platforms: ["Windows"]
developers: ["spiel"]
first_released: "<=2000"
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

# KTool CGD picture

A picture of the visual novel maker spiel, plain or packed with runs or a Huffman code. There are two kinds with different headers.

## How to recognise it

The file starts with `ktool210` or `spiel100`, and offset 8 holds the number 1 in 4 bytes.

## Versions and variants

| Signature | Depths | Order of the colours |
|---|---|---|
| `ktool210` | 24, 32 bits | red, green, blue with 24 bits; blue, green, red, opacity with 32 |
| `spiel100` | 24 bits | blue, green, red |

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows both kinds |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageCGD.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/KApp/ImageCGD.cs): both headers and the packing

## Samples

None recorded yet.

## Original software

Not found: GARbro's source names two games by spiel, Koimusubi (2000) and The Black Box (2003). archive.org was searched for both. One web search didn't give the address of the maker's site.

## Related formats

- [Carriere CGD](../c/carriere-cgd.md): another format with this ending

## Technical specification

All numbers have the low byte first.

**`ktool210`:**

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 8 | `ktool210` |
| 0x08 | 4 | 1 |
| 0x0C | 4 | not known |
| 0x10 | 4 | bits 0 to 30: where the picture record starts |

The picture record:

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | length of the unpacked pixels |
| 0x04 | 4 | not known |
| 0x08 | 2 | the low byte is the packing |
| 0x0A | 2 | length n of the part from 0x10 on that stands before the data, 16 or more |
| 0x0C | 4 | 973768 or B29EA4 hex |
| 0x10 | 2 | width |
| 0x12 | 2 | height |
| 0x14 | 2 | bits per pixel |
| 0x16 | | not known, up to 0x10 + n |
| 0x10 + n | | the data |

**`spiel100`:**

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 8 | `spiel100` |
| 0x08 | 4 | 1 |
| 0x0C | 4 | not known |
| 0x10 | 4 | where the data start |
| 0x14 | 4 | not known |
| 0x18 | 2 | width |
| 0x1A | 2 | height |
| 0x1C | 2 | not known |
| 0x1E | 1 | bits per pixel |
| 0x1F | 1 | packing |

**Packing:**

- 0: none.
- 1 to 4: runs, in that many passes. With n passes, pass 1 fills bytes 0, n, 2n and so on, pass 2 fills bytes 1, n + 1 and so on. A control byte is signed. Negative: that many plain bytes follow. Positive: the next byte is repeated that many times. 0 = the pass ends.
- 16: a Huffman code. First come the weights of the 256 byte values, one byte each, packed as in way 1. Symbol 256 gets the weight 1. The tree is built by joining the two items with the smallest weight, again and again; if weights are equal, the item with the lower number wins. The smaller one becomes the 0 side. New items are numbered on from 257. The bits are read from the highest one of each byte.

The top row comes first, without padding.

## Open questions and notes

- The year is that of the oldest game named in the source of GARbro.
- Symbol 256 is most likely the end mark. GARbro stops when all pixels are filled and doesn't look for it.
- A search of public code found only ports of this reader.

## Sources

- [GARbro, `ImageCGD.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/KApp/ImageCGD.cs)
