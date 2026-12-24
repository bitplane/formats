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

None recorded yet.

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

**Method 2.** Each channel is a packed plane in which every byte is the difference from the one before.

**Method 3.** Each channel is cut into blocks of 8 × 8 pixels; blocks of a single value are stored as one byte, the others are packed.

The packing is LZSS with a window of 4,096 bytes, filled with zeroes, with writing started at 0xFEE, and with the flags apart from the data. Flags are read from the highest bit; 1 is a copy, a 16-bit number with the place in the upper 12 bits and the length less 3 in the lower 4.

## Open questions and notes

- The PSB files of the emote and Kirikiri systems start with `PSB` and a zero byte. They are another format.

## Sources

- Date: no source
- [GARbro, `ImagePSB.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Cmvs/ImagePSB.cs)
