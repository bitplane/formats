---
id: vitamin-mfc
name: "Vitamin MFC picture"
also_known_as: []
kinds: ["raster"]
extensions: ["mfc"]
mime_types: []
platforms: ["Windows"]
developers: ["Vitamin"]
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

# Vitamin MFC picture

A picture with transparency from visual novels of the Japanese maker Vitamin. It is a 4-bit mask with an SBI picture behind it.

## How to recognise it

The file starts with `MFC` and the byte 0A, then the bytes 1, 0, 1 and 4.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageMFC.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Vitamin/ImageMFC.cs)

## Samples

None recorded yet.

## Original software

Not found. archive.org was searched for the maker's games. A web search found no site of the maker.

## Related formats

- [Vitamin SBI picture](../v/vitamin-sbi.md): the picture inside

## Technical specification

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | `MFC` 0A |
| 0x04 | 4 | 1, 0, 1, 4 |
| 0x08 | 4 | not known |
| 0x0C | 4 | place of the SBI picture |
| 0x10 | 8 | not known |
| 0x18 | | packed mask |

Numbers have the low byte first. The size of the picture is only in the SBI part.

The mask is packed with runs: a byte below 0x80 is a count of plain bytes, and from 0x80 the next byte is written c − 0x80 times. It holds 4 bits per pixel, the first pixel in the low half of a byte, and the top row first. 15 is solid. The rows aren't filled up.

## Open questions and notes

- A comment in GARbro says that the original program expects an even width.

## Sources

- Date: no source
- [GARbro, `ImageMFC.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Vitamin/ImageMFC.cs)
