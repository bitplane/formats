---
id: tanaka-bc
name: "BC packed bitmap"
also_known_as: ["TX04"]
kinds: ["raster"]
extensions: ["bc"]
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

# BC packed bitmap

A packed Windows bitmap for a Japanese visual novel engine. GARbro files it under the name of its programmer, Tanaka Tatsuhiro.

## How to recognise it

The file starts with `BC` and a header like that of a BMP. The place that the 4-byte number at 0x0A points to starts with `TX04`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageBC.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Tanaka/ImageBC.cs)

## Samples

None recorded yet.

## Original software

Not found. The programmer's name was looked for in the titles of archive.org, in Latin and in Japanese letters.

## Related formats

- [BMP](../b/bmp.md): the source of the header

## Technical specification

The header is that of a BMP, with `BC` for `BM`: place of the data at 0x0A, width at 0x12, height at 0x16, bits per pixel at 0x1C, number of colours at 0x2E (0 means 256). Pictures with 8 bits have their palette at 0x36, four bytes per colour: blue, green, red, unused. Depths are 8, 16 (5 bits per colour), 24 and 32 with transparency. Numbers have the low byte first.

The data start with `TX04`, a 2-byte row length and a 2-byte height, which must be the same as in the header. Packed bytes follow. The first two are plain. After them, by the code byte c:

| c | Meaning |
|---|---|
| 00–3F | copy; distance = bits 3 to 5 plus 1; length = bits 0 to 2 plus 2, or if they are 7 the next byte |
| 40–7F | copy from the row above; the place is 8 bytes to the left plus bits 2 to 5; length = bits 0 and 1 plus 2, or if they are 3 the next byte |
| 80–BF | the same, two rows above |
| C0–DF | copy; distance = bits 0 to 4 plus 1; one more byte is skipped, and the byte after it is the length |
| E0–FF | bits 0 to 4 plus 1 plain bytes |

A distance of 1 is the byte just before. There is no window.

With more than 8 bits, each byte is then added to the same byte of the pixel to its left. The first pixel of a row is stored as it is. The bottom row comes first.

## Open questions and notes

- The skipped byte in codes C0–DF looks as if it should have made the distance longer. A comment in GARbro says that the original program ignores it too.
- GARbro unpacks with the row length of the file, but shows the picture with rows rounded up to four bytes. Whether the two can differ isn't known.
- A search of public code found only ports of this reader.

## Sources

- Date: no source
- [GARbro, `ImageBC.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Tanaka/ImageBC.cs)
