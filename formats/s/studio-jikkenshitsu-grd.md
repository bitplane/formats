---
id: studio-jikkenshitsu-grd
name: "Studio Jikkenshitsu GRD picture"
also_known_as: []
kinds: ["raster"]
extensions: ["grd"]
mime_types: []
platforms: ["Windows"]
developers: ["Studio Jikkenshitsu"]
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

# Studio Jikkenshitsu GRD picture

A packed picture from games of the Japanese maker Studio Jikkenshitsu, with 256 colours or 24 bits. Soft edges are kept in a separate list of pixels.

## How to recognise it

The file starts with `GRD` and a space.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageGRD.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/StudioJikkenshitsu/ImageGRD.cs)
- [GARbro, `SjTransform.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/StudioJikkenshitsu/SjTransform.cs): the encryption

## Samples

None recorded yet.

## Original software

- [Maid Hunter Zero One: Nora Maid](https://archive.org/details/Maid_Hunter_Zero_One_Nora_Maid_Japan), Windows, a game for adults, disc image. Whether it has this format too is unproven

## Related formats

- [Studio Jikkenshitsu DAT picture](../s/studio-jikkenshitsu-dat.md) and [Studio Jikkenshitsu GRC picture](../s/studio-jikkenshitsu-grc.md): other pictures of the same maker; the encryption is described with the first

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | `GRD ` |
| 0x04 | 1 | bits per pixel: 8 or 24 |
| 0x05 | 1 | 0x80 = the packed pixels are encrypted, in the way of [DAT](../s/studio-jikkenshitsu-dat.md); a key is needed |
| 0x06 | 2 | width |
| 0x08 | 2 | height |
| 0x0A | 2 | not known |
| 0x0C | 4 | length of the packed pixels |
| 0x10 | 4 | not known |
| 0x14 | 4 | length of the list of soft pixels after unpacking; 0 = none |
| 0x18 | | packed pixels, then the packed list |

Both parts are packed with LZSS. The list isn't encrypted.

LZSS uses a window of 4,096 bytes, filled with zeroes, with writing started at 0xFEE. A flag byte, read from the lowest bit, says for eight items whether each is a plain byte (1) or a copy (0). A copy is two bytes: the low 8 bits of the place in the window, then the high 4 bits of the place (upper half) and the length less 3 (lower half).

The unpacked pixels start with 40 bytes that the reader passes over. With 8 bits a palette of 256 colours follows (blue, green, red, unused). Then come the pixels, with the bottom row first. Rows with 8 bits are padded to a multiple of 4 bytes, rows with 24 bits aren't.

The list of soft pixels, for pictures with 8 bits. All rows here start with the top one:

1. For each row a 2-byte number: how many soft pixels it has.
2. For each row a 4-byte number: which entry of the list is its first.
3. The entries, 4 bytes each: the x position (2 bytes), the colour (1 byte), and the alpha value from 0 to 15 (1 byte; higher values count as 15).

In a picture with this list, colour 0 is clear and all others are solid, except for the pixels in the list.

## Open questions and notes

- A search of public code found only ports of this reader.

## Sources

- Date: no source
- [GARbro, `ImageGRD.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/StudioJikkenshitsu/ImageGRD.cs)
- [GARbro, `SjTransform.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/StudioJikkenshitsu/SjTransform.cs)
