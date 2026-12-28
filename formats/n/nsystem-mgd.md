---
id: nsystem-mgd
name: "NSystem MGD picture"
also_known_as: []
kinds: ["raster"]
extensions: ["mgd"]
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

# NSystem MGD picture

A 32-bit picture of the Japanese visual novel engine NSystem. The pixels can be plain, packed in a way of its own, or a whole PNG file. A list of rectangles can follow.

## How to recognise it

The file starts with `MGD ` (with a space).

## Versions and variants

| Number at 0x18 | Pixels |
|---|---|
| 0 | not packed |
| 1 | packed, called SGD by the readers |
| 2 | a PNG file |

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows all three kinds |
| [arc_unpacker](https://github.com/vn-tools/arc_unpacker) | turns all three into PNG |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageMGD.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/NSystem/ImageMGD.cs)
- [arc_unpacker, `mgd_image_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/nsystem/mgd_image_decoder.cc): also reads the rectangles

## Samples

None recorded yet.

## Original software

Not found. archive.org was searched on 28 December 2026 for games that GARbro names, Idol Harem, Inkou Karen Doukoukai and Nami no Mani Mani.

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | `MGD ` |
| 0x04 | 2 | start of the data |
| 0x06 | 2 | number of the format |
| 0x08 | 4 | not known |
| 0x0C | 2 | width |
| 0x0E | 2 | height |
| 0x10 | 4 | length after unpacking |
| 0x14 | 4 | length of the data, with its size field |
| 0x18 | 4 | kind |
| 0x1C | 64 | not known |

At the start of the data there are four bytes with the size of the pixels, then the pixels. The unpacked picture has blue, green, red, alpha, one byte each, top row first.

**Kind 1** has two parts, each with its length (4 bytes) in front.

The first part is alpha, in runs. Two bytes are read. If the top bit is set, the lower 15 bits plus 1 give a count, and the next byte is the alpha of so many pixels. If it isn't set, the number is a count of alpha bytes that follow as they are.

The second part is the colours. The top two bits of a control byte choose the method and the lower six are *n*:

| Top bits | Meaning |
|---|---|
| 00 | *n* pixels follow as blue, green, red |
| 01 | one pixel follows; it is used *n* + 1 times |
| 10 | *n* pixels follow as changes to the pixel before, two bytes each |
| 11 | not used |

A change of two bytes has 5 bits for blue (lowest), 5 for green and 5 for red. If the top bit is set, each of these numbers is added. If not, the highest bit of each five is a sign (1 = subtract) and the lower four are the amount.

**Rectangles.** After the pixels there can be blocks with 4 unknown bytes, the size of the block (4), the number of rectangles (2) and the number 4 (2). Each rectangle has left, top, width and height, two bytes each. Four more bytes end the block.

## Open questions and notes

- **Alpha:** arc_unpacker turns the alpha values of kind 1 around, so that 0 becomes solid. GARbro uses them as they are, and shows the picture without alpha if all are 0. Which one the engine does isn't known.

## Sources

- Date: no source
- [GARbro, `ImageMGD.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/NSystem/ImageMGD.cs)
- [arc_unpacker, `mgd_image_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/nsystem/mgd_image_decoder.cc)
