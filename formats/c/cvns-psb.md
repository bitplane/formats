---
id: cvns-psb
name: "CVNS engine picture PSB"
also_known_as: ["PSB", "PSBP"]
kinds: ["raster"]
extensions: ["psb"]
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

# CVNS engine picture PSB

Pictures from the visual novel engine CVNS (later CMVS), which the Japanese maker Purple Software uses.

## How to recognise it

Starts with `PSBP`. The next 16 bytes are scrambled with bytes from the end of the file.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImagePSB.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Cmvs/ImagePSB.cs). A search of public code found only ports of this reader.

## Samples

None recorded yet.

## Original software

No copy of a game or of the engine was found. The items of the Internet Archive were searched by the maker's name. The site of [Purple Software](https://purplesoftware.jp/) first asks for the visitor's age and was not searched.

## Related formats

- [CVNS engine picture PB2](../c/cvns-pb2.md) and [CMVS engine picture PB3](../c/cvns-pb3.md): other pictures of the engine; the scrambling and the blocks are alike

## Technical specification

Numbers are little-endian. Bytes 4 to 0x13 are scrambled with the last 19 bytes of the file: 16 bytes, then two for a XOR, then one that isn't used. Each byte is first XORed with one of the two, by turns, then the key byte for that place is taken away.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `PSBP` |
| 4 | 4 | place of the tables |
| 8 | 4 | place of the data |
| 12 | 2 | method, 2 or 3 |
| 14 | 2 | width |
| 16 | 2 | height |
| 18 | 2 | bits per pixel, 24 or 32 |

The channels stand in the order blue, green, red, alpha, each with its top row first. Every channel starts with a fresh window.

**Method 2.** Each channel is a packed plane in which every byte is the difference from the one before, through the whole plane; the first one starts from 0. At the place of the tables stand the lengths of the flags of each channel (4 bytes each), then the flags. Right behind them come the lengths of the data of each channel (4 bytes each), then the data. The reader doesn't use the place of the data here.

**Method 3.** Each channel is cut into blocks of 8 × 8 pixels, row by row; at the right and bottom edge they are cut off. At the place of the tables stands the length of the part of each channel (4 bytes each), then the parts:

| Size | Meaning |
|---|---|
| 4 | length of the mask |
| 4 | length of the list of single values |
| 4 | length of the pixels after unpacking |
| | the mask: one bit for each block, the highest bit of a byte first |
| | the list |
| | the flags of the packing |

At the place of the data stand the lengths of the packed data of each channel (4 bytes each), then the data. A mask bit of 1 means that one byte of the list fills the block. With 0 the pixels of the block come from the unpacked data, row by row inside the block.

The packing is LZSS with a window of 4,096 bytes, filled with zeroes, with writing started at 0xFEE, and with the flags apart from the data. Flags are read from the highest bit; 1 is a copy, a 16-bit number with the place in the upper 12 bits and the length less 3 in the lower 4.

## Open questions and notes

- The PSB files of the emote and Kirikiri systems start with `PSB` and a zero byte. They are another format.

## Sources

- Date: no source
- [GARbro, `ImagePSB.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Cmvs/ImagePSB.cs)
