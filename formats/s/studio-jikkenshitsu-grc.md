---
id: studio-jikkenshitsu-grc
name: "Studio Jikkenshitsu GRC picture"
also_known_as: []
kinds: ["raster"]
extensions: ["grc"]
mime_types: []
platforms: ["Windows"]
developers: ["Studio Jikkenshitsu"]
first_released: "<=2002"
date_basis: "sourced limit: the game that the reader names"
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

# Studio Jikkenshitsu GRC picture

A packed picture with 256 colours from games of the Japanese maker Studio Jikkenshitsu. Pixels that are the same as a neighbour take only two bits.

## How to recognise it

There is no signature. The ending is `.grc`, and the first four bytes are 08 00 00 00, or 08 80 00 00 if the file is encrypted.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows it without its alpha channel; for encrypted files it asks for the game's key |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageGRC.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/StudioJikkenshitsu/ImageGRC.cs)
- [GARbro, `SjTransform.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/StudioJikkenshitsu/SjTransform.cs): the encryption

## Samples

None recorded yet.

## Original software

- [Maid Hunter Zero One: Nora Maid](https://archive.org/details/Maid_Hunter_Zero_One_Nora_Maid_Japan), Windows, a game for adults, disc image. GARbro's reader names it

## Related formats

- [Studio Jikkenshitsu DAT picture](../s/studio-jikkenshitsu-dat.md) and [Studio Jikkenshitsu GRD picture](../s/studio-jikkenshitsu-grd.md): other pictures of the same maker; the encryption is described with the first

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 1 | bits per pixel: 8 |
| 0x01 | 1 | 0x80 = everything from 0x20 on is encrypted, in the way of [DAT](../s/studio-jikkenshitsu-dat.md) |
| 0x02 | 2 | 0 |
| 0x04 | 2 | width |
| 0x06 | 2 | height |
| 0x08 | 4 + 4 | place and length of the control bits |
| 0x10 | 4 + 4 | place and length of the pixel bytes |
| 0x18 | 4 + 4 | place and length of the alpha channel |
| 0x20 | 1,024 | palette: blue, green, red, unused |
| 0x420 | 1 per row | the kind of each row: 0 to 3 |

The control bits have two bits for each pixel, the highest bits of a byte first. A row has width / 4 bytes of them; GARbro's reader works only for widths that are a multiple of 4. 0 means that the next pixel byte is taken. 1 to 3 mean a copy of a neighbour, which depends on the kind of the row:

| Kind | 1 | 2 | 3 |
|---|---|---|---|
| 0 | left | before | before and left |
| 1 | left | 2 to the left | 3 to the left |
| 2 | before | 2 rows before | 3 rows before |
| 3 | before and left | before | before and right |

"Before" is the row that was stored before this one. The bottom row comes first, so in the picture it is the one below.

## Open questions and notes

- GARbro reads the place and length of the alpha channel but doesn't use them, so its layout isn't known.
- A search of public code found only ports of this reader.

## Sources

- Date: the reader in [GARbro](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/StudioJikkenshitsu/ImageGRC.cs) names a game of 12 April 2002
- [GARbro, `ImageGRC.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/StudioJikkenshitsu/ImageGRC.cs)
- [GARbro, `SjTransform.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/StudioJikkenshitsu/SjTransform.cs)
