---
id: ivory-sg
name: "Ivory SG picture"
also_known_as: ["SG", "fSG", "fSGX"]
kinds: ["raster"]
extensions: ["sg"]
mime_types: []
platforms: ["Windows"]
developers: ["Ivory"]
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

# Ivory SG picture

Pictures from games made with what GARbro calls the Ivory engine. The pixels are plain, packed in one of three ways, or a scrambled [JPEG](../j/jpeg.md) file. A second kind of file holds several of these pictures.

## How to recognise it

A single picture starts with `fSG ` (with a space) and has `cRGB` or `cJPG` at offset 8. A file with several pictures starts with `fSGX` and has `cOBJ` at offset 8.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows all kinds and lists the pictures of an `fSGX` file |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageSG.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Ivory/ImageSG.cs): the pictures
- [GARbro, `ArcSG.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Ivory/ArcSG.cs): the `fSGX` file
- [GARbro, `ArcPK.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Ivory/ArcPK.cs): `Decrypt`, for the JPEG kind. A search of public code found only ports of this reader.

## Samples

None recorded yet.

## Original software

Not found: archive.org was searched for Triangle Heart (1998) and Happy Breeding, games by Ivory. The web archive has no copies of ivory-soft.com.

## Related formats

- [Ivory MMD picture](../i/ivory-mmd.md), [Ivory MOE and SHW picture](../i/ivory-moe.md): older formats

## Technical specification

Numbers have the low byte first. At offset 4 stands the size of the picture, as the `fSGX` reader shows.

| `cRGB` | `cJPG` | Size | Meaning |
|---|---|---|---|
| 0x08 | 0x08 | 4 | `cRGB` or `cJPG` |
| 0x10 | 0x10 | 4 | size of the header, counted from offset 8; the data follow it |
| 0x14 | 0x14 | 4 | size of the data |
| 0x18 | | 2 | packing |
| 0x20 | 0x1C | 2 + 2 | place on the screen, x and y |
| 0x24 | 0x20 | 2 | width |
| 0x26 | 0x22 | 2 | height |
| 0x2A | | 2 | bits per pixel: 24 or 32 |
| | 0x28 | 4 | key |

**`cRGB`.** Pixels are blue, green, red and, with 32 bits, alpha; top row first. Packings 2 and 3 start their rows with a list that gives the place of each row in four bytes, counted from the end of the list.

- **0:** plain.
- **1:** each row has all blue values, then all green, red and alpha ones. A code byte has the count in its low six bits; if bit 6 is set, the next byte is added below them, which makes 14 bits. If bit 7 is set, one value follows and is repeated; else that many plain values follow.
- **2, with 24 bits:** a palette of 256 colours comes first (blue, green, red, unused), then the list. In a code byte bit 0 = run, and the high six bits are the count; if bit 1 is set, the next byte holds the higher bits of the count. A run has one colour number, else there is one for each pixel.
- **2, with 32 bits:** the same palette and list, but the rows are strings of bits, read from the lowest bit. Each step has a bit for a run, a bit for a long count, and the count in 2 or 10 bits. Then come four bits of alpha and eight bits of colour number, once for a run, else for each pixel. Alpha 0 stays 0; other values become value × 16 + 15.
- **3:** as 1, but with whole pixels in the place of single values.

**`cJPG`.** The data are a JPEG file, scrambled in words of four bytes. The key is rotated left by one bit from word to word. In each word, two neighbouring bits change places where the two bits of the key at the same place differ; then the word is XORed with the key. Bytes left over at the end stay as they are.

**`fSGX`.** From offset 8 there is a chain of blocks. Each has `cOBJ`, the size of the block in four bytes, eight bytes of unknown meaning, and then a whole `fSG ` picture.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [GARbro, `ImageSG.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Ivory/ImageSG.cs)
- [GARbro, `ArcSG.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Ivory/ArcSG.cs)
- [GARbro, `ArcPK.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Ivory/ArcPK.cs)
