---
id: u-me-soft-ike-bitmap
name: "U-Me Soft ike bitmap"
also_known_as: ["BMP/IKE"]
kinds: ["raster"]
extensions: ["bmp"]
mime_types: []
platforms: ["Windows"]
developers: ["U-Me Soft"]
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
needs: ["date", "samples", "documentation"]
---

# U-Me Soft ike bitmap

A BMP file packed with DIET, a packer for MS-DOS, from Windows visual novels of U-Me Soft. Only the signature of DIET is changed.

## How to recognise it

The file starts with the bytes `9D 89`, then `ike`. `BM` stands at offset 15. Normal files of DIET have `dlz` in the place of `ike`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageIKE.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/UMeSoft/ImageIKE.cs): how the picture is found
- [GARbro, `ArcBIN.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/UMeSoft/ArcBIN.cs): the packing
- [Deark, `diet.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/diet.c): the files of DIET. The header and the packing are the same but for the signature

## Samples

None recorded yet.

## Original software

- [Echeross](https://archive.org/details/20220616_202206), U-Me Soft (label Petit Ume), 10 September 2004, Windows, for adults, disc image. Not checked that it has this format

## Related formats

- [U-Me Soft GRX picture](../u/u-me-soft-grx.md): another picture of this maker

## Technical specification

Numbers have the low byte first. The names of the fields that GARbro doesn't use come from Deark's reader for DIET.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 2 | `9D 89` |
| 0x02 | 3 | `ike` |
| 0x05 | 1 | lower 4 bits: bits 16 to 19 of the packed length. Upper 4 bits: flags |
| 0x06 | 2 | bits 0 to 15 of the packed length |
| 0x08 | 2 | checksum of the packed data (CRC-16, the kind of ARC) |
| 0x0A | 1 | upper 6 bits: bits 16 to 21 of the unpacked length |
| 0x0B | 2 | bits 0 to 15 of the unpacked length |
| 0x0D | | packed data |

The unpacked data are a whole [BMP](../b/bmp.md) file.

**Bits.** They come in words of 2 bytes, low byte first, and are used from the lowest bit up. The next word is read as soon as the last bit of a word is used, not later. Whole bytes stand between the words, at the place that was reached.

- `1`: one plain byte follows.
- `01`: a copy of 3 bytes or more. A byte b follows, then the distance and the length.
- `00`: a copy of 2 bytes. A byte b follows, then the distance.

**Distance for `01`.** In this table x are bits that form the number v, the first one being the highest:

| Bits | Distance |
|---|---|
| x 1 | 256 × (2 − v) − b |
| x 0 1 | 256 × (4 − v) − b |
| x 0 0 x 1 | 256 × (8 − v) − b |
| x 0 0 x 0 x 1 | 256 × (16 − v) − b |
| x 0 0 x 0 x 0 x | 256 × (32 − v) − b |

**Length for `01`.**

| Bits | Length |
|---|---|
| 1 | 3 |
| 01 | 4 |
| 001 | 5 |
| 0001 | 6 |
| 00001 x | 7 + x |
| 000000 x x x | 9 + v |
| 000001 | a byte follows: the byte + 17 |

**Distance for `00`.** One bit follows. If it is 1, three more bits v follow, and the distance is 256 × (9 − v) − b. If it is 0, the distance is 256 − b. But if b is then 255, it is no copy. One more bit follows: 0 is the end of the data, 1 means nothing here and is skipped.

Distances count bytes, and distance 1 is the last byte written.

## Open questions and notes

- The sounds of the same games can have the same packing ([source](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/UMeSoft/AudioIKE.cs)).
- DIET uses the last code, `00` with b = 255 and a 1 bit, for programs. Deark stops there in a data file.

## Sources

- Date: no source
- [GARbro, `ImageIKE.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/UMeSoft/ImageIKE.cs)
- [GARbro, `ArcBIN.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/UMeSoft/ArcBIN.cs)
- [Deark, `diet.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/diet.c)
