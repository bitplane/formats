---
id: pandora-xl24
name: "Pandora.box XL24 picture"
also_known_as: []
kinds: ["raster"]
extensions: ["bmp"]
mime_types: []
platforms: ["Windows"]
developers: ["Pandora.box"]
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

# Pandora.box XL24 picture

A run-length packed 24-bit picture of the Japanese game maker Pandora.box. The files have the ending `.bmp` but aren't BMP files.

## How to recognise it

The file starts with `XL24`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageXL24.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Pandora/ImageXL24.cs)

## Samples

None recorded yet.

## Original software

- [Elysion: Eien no Sanctuary](https://archive.org/details/elysion-eien-no-sanctuary) (Terios, 2000, Windows), a game for adults. Changed copy: runs without installation and is patched for newer Windows and for Japanese text; no unchanged copy was found

## Related formats

- [BMP](../b/bmp.md): a different format with the same ending

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | `XL24` |
| 0x04 | 4 | not known |
| 0x08 | 4 | width |
| 0x0C | 4 | height |
| 0x10 | | rows, the bottom one first |

A pixel is blue, green, red. A row is a series of control bytes with their data. It ends when the width is reached or at an end code. All bytes that nothing is written to are 0.

| Control byte | Meaning |
|---|---|
| 0x00 | the next byte plus 2 is a count of pixels to skip |
| 0x01 | skip one pixel |
| 0x02 to 0x7F | so many pixels follow as they are |
| 0x80 | end of the row |
| 0x81 to 0xFE | one pixel follows; it is used (control byte - 0x80) times |
| 0xFF | one pixel follows; it fills the rest of the row |

Each row but the first is then combined with the finished row below it in the picture, byte by byte, with exclusive or.

## Open questions and notes

- A search of public code found only ports of this reader.

## Sources

- Date: no source
- [GARbro, `ImageXL24.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Pandora/ImageXL24.cs)
