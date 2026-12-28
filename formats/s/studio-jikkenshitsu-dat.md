---
id: studio-jikkenshitsu-dat
name: "Studio Jikkenshitsu DAT picture"
also_known_as: ["SPEED DAT"]
kinds: ["raster"]
extensions: ["dat"]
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

# Studio Jikkenshitsu DAT picture

A picture with up to 256 colours from games of the Japanese maker Studio Jikkenshitsu, with an optional 16-step alpha channel. Some games encrypt it.

## How to recognise it

There is no signature. Byte 1 is 0, byte 2 is 1, and the four bytes from 0x04 are 0. The bytes seen most often at the start are 03 00 01 00, 07 00 01 00, 0B 00 01 00 and 46 00 01 00, by GARbro's list.

## Versions and variants

| Flag in byte 0 | Meaning |
|---|---|
| 8 | encrypted |
| 4, with 0x10 to 0x80 all clear | has an alpha channel |

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows it; for encrypted files it asks for the game's key |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageDAT.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/StudioJikkenshitsu/ImageDAT.cs)
- [GARbro, `SjTransform.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/StudioJikkenshitsu/SjTransform.cs): the encryption

## Samples

None recorded yet.

## Original software

- [Maid Hunter Zero One: Nora Maid](https://archive.org/details/Maid_Hunter_Zero_One_Nora_Maid_Japan), Windows, a game for adults, disc image. Whether it has this format too is unproven

## Related formats

- [Studio Jikkenshitsu GRC picture](../s/studio-jikkenshitsu-grc.md) and [Studio Jikkenshitsu GRD picture](../s/studio-jikkenshitsu-grd.md): other pictures of the same maker

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 2 | flags |
| 0x02 | 2 | byte 0x02 is 1; the next one isn't checked |
| 0x04 | 4 | 0 |
| 0x08 | 14 | not known |
| 0x16 | 2 | width |
| 0x18 | 2 | height |
| 0x1A | 4 | not known |
| 0x1E | 2 | number of colours, up to 256 |
| 0x20 | 2 | not known |
| 0x22 | 4 | length of the packed pixels; 0 = not packed |
| 0x26 | 4 each | palette: blue, green, red, unused |
| | | pixels |
| | 4 | with an alpha channel: its packed length; 0 = there is none |
| | | alpha channel |

One byte is one pixel, and the bottom row comes first. The alpha channel has 4 bits per pixel, the upper half of a byte first; 15 is solid.

Packing: bytes are copied until two equal ones follow each other. The next byte is then the length of the whole run, with these two. After it, the search for equal bytes starts anew.

Encrypted files have the packed pixels and the packed alpha channel scrambled with a key that differs from game to game. The method is plain [DES](https://en.wikipedia.org/wiki/Data_Encryption_Standard), each block of 8 bytes by itself (ECB); reading means decrypting. The rest at the end, if it is shorter than 8 bytes, isn't encrypted. The key is a text of up to 16 characters, of which only the lower 4 bits count. These make the 8 bytes of the DES key: the first character is the upper half of the first byte, the second the lower half, and so on. Missing characters count as 0.

## Open questions and notes

- The source shows files without a palette as a grey picture with 4 bits per pixel. How those are stored isn't explained further.
- A search of public code found only ports of this reader.

## Sources

- Date: no source
- [GARbro, `ImageDAT.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/StudioJikkenshitsu/ImageDAT.cs)
- [GARbro, `SjTransform.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/StudioJikkenshitsu/SjTransform.cs)
