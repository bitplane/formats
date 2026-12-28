---
id: u-me-soft-grx
name: "U-Me Soft GRX picture"
also_known_as: ["SGX"]
kinds: ["raster"]
extensions: ["grx", "sgx"]
mime_types: []
platforms: ["Windows"]
developers: ["U-Me Soft"]
first_released: "<=2009"
date_basis: "sourced limit: the date of the oldest program that has it"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "documentation"]
---

# U-Me Soft GRX picture

A picture with optional transparency for the ADV System of the Japanese maker U-Me Soft. It is packed row by row with copies from 15 fixed places near the pixel. An SGX file is a GRX picture behind a list of frames.

## How to recognise it

A picture starts with `GRX` and the byte 1A, a picture with frames with `SGX` and the byte 1A.

## Versions and variants

| Bits per pixel | Contents |
|---|---|
| 8 | grey in GARbro |
| 15 | 5 bits each for red, green and blue |
| 16 | 5 bits red, 6 green, 5 blue |
| 24, 32 | blue, green, red (and an unused byte) |

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows both |
| [Crass](https://github.com/shangjiaxuan/Crass-source) | unpacks archives and turns the picture into a BMP; dated 2009 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageGRX.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/UMeSoft/ImageGRX.cs)
- [Crass, `ADVSystem.cpp`](https://github.com/shangjiaxuan/Crass-source/blob/4aff113b98fc39fb85f64501ab47c580df779a3d/cui/ADVSystem/ADVSystem.cpp): the same picture, with names for the header fields of GRX and SGX

## Samples

None recorded yet.

## Original software

- [Echeross](https://archive.org/details/20220616_202206), U-Me Soft (label Petit Ume), 10 September 2004, Windows, for adults, disc image. Not checked that it has this format

## Related formats

- [AdvSys GR2](../a/advsys-gr2.md): another picture of this maker's engine

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | `GRX` 1A |
| 0x04 | 1 | 1 = packed |
| 0x05 | 1 | 1 = with transparency |
| 0x06 | 2 | bits per pixel |
| 0x08 | 2 | width |
| 0x0A | 2 | height |
| 0x0C | 4 | place of the transparency, counted from 0x10; 0xFFFFFFFF = none |
| 0x10 | | pixels |

The top row comes first. Plain rows have the width rounded up to a multiple of 4 pixels, and 24-bit pixels take 4 bytes there.

In packed data, each row is a list of items until the row is full. The two low bits of an item are the count. If bit 2 is set, the next byte × 4 is added. The count is one more than that. The upper 4 bits choose the source:

- **0 with bit 3 set:** that many plain pixels follow (3 bytes each in a 24-bit picture).
- **0 with bit 3 clear:** one pixel follows and is written that many times.
- **1 to 15:** the pixels are copied from a fixed place:

| Source | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Rows up | 1 | 1 | 1 | 0 | 2 | 2 | 2 | 0 | 4 | 4 | 4 | 2 | 2 | 4 | 4 |
| Columns | 0 | −1 | +1 | −2 | 0 | −2 | +2 | −4 | 0 | −4 | +4 | −4 | +4 | −2 | +2 |

The transparency is packed in the same way with one byte per pixel; 255 is solid.

**SGX.** The 4-byte number at 4 is the place of the GRX picture and the one at 8 the number of frames. Each frame has 12 bytes: x, y, width and height with 2 bytes each, and a 4-byte number. GARbro calls it the transparent colour, while Crass notes that it is always −1.

## Open questions and notes

- A comment in Crass says that its reader for the transparency isn't finished for all depths.

## Sources

- [GARbro, `ImageGRX.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/UMeSoft/ImageGRX.cs)
- [Crass, `ADVSystem.cpp`](https://github.com/shangjiaxuan/Crass-source/blob/4aff113b98fc39fb85f64501ab47c580df779a3d/cui/ADVSystem/ADVSystem.cpp)
