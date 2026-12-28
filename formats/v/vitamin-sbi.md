---
id: vitamin-sbi
name: "Vitamin SBI picture"
also_known_as: []
kinds: ["raster"]
extensions: ["cmp"]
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

# Vitamin SBI picture

A picture packed with runs, from visual novels of the Japanese maker Vitamin.

## How to recognise it

The file starts with `SBI` and the byte 0A, then the bytes 1 and 0.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageSBI.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Vitamin/ImageSBI.cs)

## Samples

None recorded yet.

## Original software

Not found. archive.org was searched for the maker's games. A web search found no site of the maker.

## Related formats

- [Vitamin MFC picture](../v/vitamin-mfc.md): this picture with transparency

## Technical specification

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | `SBI` 0A |
| 0x04 | 2 | 1, 0 |
| 0x06 | 1 | bits per pixel: 8, 16, 24 or 32 |
| 0x07 | 2 | width |
| 0x09 | 2 | height |
| 0x0B | 4 | length of the file |
| 0x0F | 1 | 0 = with a palette, for 8 bits; otherwise the pixels are grey |
| 0x10 | 1 | not 0 = packed |
| 0x20 | | palette, then pixels |

Numbers have the low byte first. The palette has 256 colours of 3 bytes: red, green, blue. 16-bit pixels have 5 bits red, 6 green and 5 blue, with blue lowest. The others are blue, green, red, and with 32 bits an unused byte. The bottom row comes first.

Plain rows are filled up to a multiple of 4 bytes. Packed data have no such filling. An item starts with a byte c. Below 0x80, c plain pixels follow. From 0x80, one pixel follows and is written c − 0x80 times. Runs go on over the ends of rows.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [GARbro, `ImageSBI.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Vitamin/ImageSBI.cs)
