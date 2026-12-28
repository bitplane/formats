---
id: primel-gbc
name: "Primel GBC picture"
also_known_as: []
kinds: ["raster"]
extensions: ["gbc"]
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

# Primel GBC picture

A picture of the Japanese visual novel engine Primel the Adventure System. It is packed without loss in blocks of 8 × 8 pixels, read in a zigzag as in JPEG.

## How to recognise it

The file starts with `GBCF`.

## Versions and variants

| High byte of the number at 0x12 | Packing |
|---|---|
| 8 | second method |
| anything else | first method |

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows both methods |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageGBC.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Primel/ImageGBC.cs)

## Samples

None recorded yet.

## Original software

Not found. archive.org was searched on 28 December 2026 for Primel, and one web search was made. GARbro gives the name Primel and no game.

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | `GBCF` |
| 0x08 | 4 | width |
| 0x0C | 4 | height |
| 0x10 | 2 | bits per pixel: 8 (grey), 24 or 32 |
| 0x12 | 2 | flags |
| 0x30 | | packed blocks |

The other bytes aren't known. The blocks go from left to right and from top to bottom. A block has 64 values for the first channel, then 64 for the next. Blocks that go over the right or bottom edge are cut. The values come in the zigzag order of JPEG: place 0, 1, 8, 16, 9, 2, 3, 10 and so on, counted along the rows of the block.

**Numbers.** Bits are read from the top of each byte. Four bits say what follows:

| Four bits | Value |
|---|---|
| 0 | 0 |
| 1 | 1 |
| *k* = 2 to 7 | *k* - 1 more bits, plus 2^(*k* - 1): 2 to 127 |
| 8 | -1 |
| 9 | -2 |
| *k* = 10 to 15 | *k* - 9 more bits, less 2^(*k* - 8): -128 to -3 |

**First method**

1. In the first channel each value is the difference to the one before it in zigzag order; the first starts from 0.
2. In the other channels the top row is summed from left to right and the left column from top to bottom. Then, row by row, each other value has the finished value above and to the left of it added.
3. 128 is taken off every value.

The channels are red, green, blue for 24 bits and alpha, red, green, blue for 32 bits.

**Second method**

1. The four bits 0 start a run of zeroes. Bits are read until one is 0; the run is 1 plus the number of bits that were 1. If 15 of them were 1, the block ends there and the rest is 0.
2. The rows are summed from left to right, then the columns from top to bottom.

The channels are red, green, blue and alpha. Nothing is taken off.

## Open questions and notes

- A search of public code found only ports of this reader. Crass has a reader for the archives of this engine, but not for this picture.

## Sources

- Date: no source
- [GARbro, `ImageGBC.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Primel/ImageGBC.cs)
