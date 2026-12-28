---
id: riddle-soft-gcp
name: "Riddle Soft GCP picture"
also_known_as: ["CMP1"]
kinds: ["raster"]
extensions: ["gcp"]
mime_types: []
platforms: ["Windows"]
developers: ["Riddle Soft"]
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

# Riddle Soft GCP picture

A packed [BMP](../b/bmp.md) file of the Japanese visual novel maker Riddle Soft.

## How to recognise it

The file starts with `CMP1`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows it |
| [arc_unpacker](https://github.com/vn-tools/arc_unpacker) | turns it into PNG |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageGCP.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/RiddleSoft/ImageGCP.cs)
- [arc_unpacker, `cmp_image_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/riddle_soft/cmp_image_decoder.cc) and [`lzss.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/algo/pack/lzss.cc): the picture and the packing

## Samples

None recorded yet.

## Original software

Not found. The titles and makers on archive.org gave no game of Riddle Soft, and the web archive's list for riddlesoft.com is empty.

## Related formats

- [BMP](../b/bmp.md): what is inside

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | `CMP1` |
| 0x04 | 4 | length after unpacking |
| 0x08 | 4 | packed length |
| 0x0C | | packed BMP file |

**Packing.** This is LZSS with single bits, read from the top of each byte.

- Bit 1: the next 8 bits are one byte of the file.
- Bit 0: a copy. 11 bits give the place in the window and 4 bits the length less 2, so 2 to 17 bytes.

The window has 2,048 bytes, and writing starts at 0x7EF. The place in a copy is counted from the start of the window, not back from the last byte. GARbro fills the first 0x7EF bytes with spaces (0x20) and leaves the last 17 at 0. arc_unpacker fills the whole window with zeroes.

## Open questions and notes

- **Window:** the two readers fill it differently, as said above. It matters only if a file copies from a place that nothing was written to.
- In some 24-bit files the rows of the BMP aren't filled up to four bytes; GARbro finds this out by the length.

## Sources

- Date: no source
- [GARbro, `ImageGCP.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/RiddleSoft/ImageGCP.cs)
- [arc_unpacker, `cmp_image_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/riddle_soft/cmp_image_decoder.cc)
- [`lzss.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/algo/pack/lzss.cc)
