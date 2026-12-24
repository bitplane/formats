---
id: mixwill-pb
name: "Mixwill PB picture"
also_known_as: ["PB00"]
kinds: ["raster"]
extensions: ["pb"]
mime_types: []
platforms: ["Windows"]
developers: ["Mixwill Soft"]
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

# Mixwill PB picture

A run-length packed picture of the Japanese visual novel maker Mixwill Soft. Red, green, blue and alpha are packed one after the other.

## How to recognise it

The file starts with `PB00`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImagePB00.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Mixwill/ImagePB00.cs)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | `PB00` |
| 0x04 | 4 | number of channels, 3 or 4 |
| 0x08 | 4 | width |
| 0x0C | 4 | height |
| 0x10 | 4 × 4 | packed length of each channel |
| 0x20 | | channels, one after the other |

The order of the channels is red, green, blue, alpha. Each has one byte per pixel, with the top row first, and the packing doesn't stop at the end of a row.

**Packing.** A signed byte *b* is read:

| *b* | Meaning |
|---|---|
| 0 to 127 | *b* + 1 bytes follow as they are |
| -128 to -1 | the next byte is used 1 - *b* times (2 to 129) |

This is the same as PackBits, except that PackBits doesn't use -128.

## Open questions and notes

- A search of public code found only ports of this reader.

## Sources

- Date: no source
- [GARbro, `ImagePB00.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Mixwill/ImagePB00.cs)
