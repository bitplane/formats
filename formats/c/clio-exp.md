---
id: clio-exp
name: "Clio EXP bitmap"
also_known_as: ["EXP", "PXEN"]
kinds: ["raster"]
extensions: ["exp"]
mime_types: []
platforms: ["Windows"]
developers: ["Clio"]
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

# Clio EXP bitmap

A Windows bitmap packed by replacing pairs of bytes with single bytes, used in visual novels of the Japanese maker Clio.

## How to recognise it

The file starts with `PXEN`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | unpacks and shows it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageEXP.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Clio/ImageEXP.cs): header and unpacking

## Samples

None recorded yet.

## Original software

None found. In December 2026 archive.org was searched for the maker, without a result. A web search for the maker's site found nothing either.

## Related formats

- [BMP](../b/bmp.md): the format inside

## Technical specification

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | `PXEN` |
| 0x04 | 32 | name of the bitmap |
| 0x24 | 4 | unpacked length, low byte first |
| 0x28 | | blocks |

The unpacked data are a whole [BMP](../b/bmp.md) file.

**Block.** Each block has a table with 256 entries, then a length, then the packed bytes. At the start every byte stands for itself. The table is read like this, with the place t = 0:

1. Read a byte c. If it is above 127, add c − 127 to t and set c to 0.
2. If t is 256, the table is finished.
3. Read c + 1 entries. For each, read one byte. If it is the same as t, the byte t stands for itself. Otherwise read a second byte: t stands for these two. Add 1 to t.
4. If t is 256, the table is finished. Otherwise go back to step 1.

The length has 2 bytes, here with the high byte first. Then that many packed bytes follow. A byte that stands for itself is written. Any other is replaced by its two bytes, the first one first, and these are looked up again in the same way.

The blocks go on until the unpacked length is reached.

## Open questions and notes

- GARbro uses the 32 bytes of the name as working space for bytes that still have to be looked up. A deeper nesting would fail there.
- A search of public code found only ports of this reader.

## Sources

- Date: no source
- [GARbro, `ImageEXP.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Clio/ImageEXP.cs)
