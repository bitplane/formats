---
id: lilim-abm
name: "LiLiM ABM picture"
also_known_as: []
kinds: ["raster", "animation"]
extensions: ["abm"]
mime_types: []
platforms: ["Windows"]
developers: ["LiLiM"]
first_released: "<=2006"
date_basis: "sourced limit: the date of the oldest program that has it"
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

# LiLiM ABM picture

A picture of the Japanese visual novel maker LiLiM. It has the headers of a Windows BMP file, but the pixels after them are packed in a way that BMP doesn't have. One kind holds several frames.

## How to recognise it

The file starts with `BM`, like a [BMP](../b/bmp.md) file. It is ABM if the signed 16-bit number at 0x1C is -8, 1 or 2, or if that number is 8, 24, -24 or 32 and the size at offset 2 isn't the real length of the file.

## Versions and variants

| Number at 0x1C | Contents |
|---|---|
| 8 | 8-bit pixels, not packed |
| -8 | 8-bit pixels, packed |
| 24 or -24 | 24-bit pixels, packed |
| 32 | 32-bit pixels, packed |
| 1 | several 24-bit frames; each one after the first holds the changes |
| 2 | several 32-bit frames, each with its own place and size |

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows all kinds; the frames of kinds 1 and 2 are read as an archive |
| [arc_unpacker](https://github.com/vn-tools/arc_unpacker) | turns the kinds -8 and 32 into PNG |
| [abm2bmp](https://web.archive.org/web/2012id_/http://asmodean.reverse.net/pages/exaos.html) by asmodean | turns 32-bit files into BMP; came with its source, December 2006 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageABM.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Lilim/ImageABM.cs) and [`ArcABM.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Lilim/ArcABM.cs): the single pictures and the ones with frames
- [arc_unpacker, `abm_image_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/lilim/abm_image_decoder.cc)
- [asmodean, `exaos`](https://web.archive.org/web/2012id_/http://asmodean.reverse.net/pages/exaos.html): an archived page with the tool abm2bmp and a remark on the odd way the alpha values are stored

## Samples

None recorded yet.

## Original software

Not found: archive.org was searched for the maker and its games. The web archive's list for lilim.com, the likely address of the maker, has no program.

## Related formats

- [BMP](../b/bmp.md): the headers come from it
- [SYSD DBM picture](../s/sysd-dbm.md) and [LiLiM IMG hidden picture](../l/lilim-img.md): other pictures of the same maker

## Technical specification

Numbers have the low byte first. The first 0x36 bytes are the two headers of a BMP file. The readers use these fields:

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 2 | `BM` |
| 0x02 | 4 | size |
| 0x0A | 4 | start of the pixels |
| 0x12 | 4 | width |
| 0x16 | 4 | height |
| 0x1C | 2 | kind, signed; see the table above |

The 8-bit kinds have 256 colours at 0x36, four bytes each: blue, green, red, unused. The top row comes first, although the height is positive.

**Packing.** A control byte is read, then:

| Control byte | Meaning |
|---|---|
| 0x00 | the next byte is a count; so many bytes of the picture are skipped and stay 0 |
| 0xFF | the next byte is a count; so many bytes follow as they are |
| 0x01 to 0xFE | one byte of the picture follows |

The count is in bytes of colour, not in pixels: a run of 30 is ten pixels. There is no window and no copying from earlier data, except in the frames of kind 1.

Alpha isn't stored as a fourth byte. It comes from the control byte: a skipped pixel has 0, a pixel from a plain run has 255, and for a single byte the control byte is the alpha value. In 32-bit files the same value therefore stands three times, before blue, before green and before red. GARbro takes the one before red. With 24 bits GARbro doesn't use the control byte as alpha. With -8 it does, and arc_unpacker doesn't.

**Frames.** Kinds 1 and 2 have the number of frames at 0x3A (2 bytes) and a list of their starts from 0x42 on (4 bytes each).

- Kind 1: the first frame is plain 24-bit pixels. The others are packed as above and written over the frame before; skipped bytes keep their old value.
- Kind 2: each frame has x, y, width and height (4 bytes each) and one more byte, then packed 32-bit pixels.

## Open questions and notes

None recorded yet.

## Sources

- [GARbro, `ImageABM.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Lilim/ImageABM.cs)
- [`ArcABM.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Lilim/ArcABM.cs)
- [arc_unpacker, `abm_image_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/lilim/abm_image_decoder.cc)
- [asmodean, `exaos`](https://web.archive.org/web/2012id_/http://asmodean.reverse.net/pages/exaos.html)
