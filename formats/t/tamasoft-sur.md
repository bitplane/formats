---
id: tamasoft-sur
name: "TamaSoft SUR picture"
also_known_as: ["ESUR", "EBTN"]
kinds: ["raster"]
extensions: ["sur", "btn"]
mime_types: []
platforms: ["Windows"]
developers: ["TamaSoft"]
first_released: "<=2006"
date_basis: "sourced limit: the dates of the files on a disc of the maker's game"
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

# TamaSoft SUR picture

A packed 32-bit picture with transparency, for the adventure game system of the Japanese maker TamaSoft. Buttons are the same picture behind a longer header.

## How to recognise it

A picture starts with `ESUR`, a button with `EBTN`.

## Versions and variants

| Signature | Ending | Contents |
|---|---|---|
| `ESUR` | `.sur` | a picture |
| `EBTN` | `.btn` | a list of 4-byte entries, then a complete `ESUR` picture |

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows both |
| [ExtractData](https://github.com/lioncash/ExtractData/blob/e42dde4e96f00be68ac36f1b5b09b4a3211bd10a/Extract/LostChild.cpp) | unpacks them; its picture output is switched off in the source |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- GARbro, [`ImageSUR.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/TamaSoft/ImageSUR.cs)
- [ExtractData, `LostChild.cpp`](https://github.com/lioncash/ExtractData/blob/e42dde4e96f00be68ac36f1b5b09b4a3211bd10a/Extract/LostChild.cpp): the same header and packing, and a related file `.LAD`

## Samples

None recorded yet.

## Original software

- [LOST CHILD](https://archive.org/details/lc-001), Tama-Soft, 2006, Windows, disc image. GARbro names this game for the maker's archives

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | `ESUR` |
| 0x04 | 4 | length after unpacking plus 32, by ExtractData |
| 0x08 | 4 | width |
| 0x0C | 4 | height |
| 0x10 | 16 | not known |
| 0x20 | | packed pixels |

LZSS with a window of 4,096 bytes, filled with zeroes, with writing started at 0xFEE. A flag byte, read from the lowest bit, says for eight items whether each is a plain byte (1) or a copy (0). A copy is two bytes: the first is the upper 8 bits of the place in the window, the upper half of the second is the low 4 bits of the place, and its lower half plus 3 is the length.

The pixels are blue, green, red, alpha, with the top row first.

**Buttons.** In an `EBTN` file the 4-byte number at 4 is the number of entries. The entries start at 0x30, each with 4 bytes, and the picture follows. What the entries mean isn't known.

**`.LAD`, by ExtractData.** Width at 0x08, height at 0x0C, length after unpacking at 0x1C, data from 0x20 with the same packing. It holds 8 bits per pixel.

## Open questions and notes

None recorded yet.

## Sources

- Date: [LOST CHILD](https://archive.org/details/lc-001): the files on the disc are dated 21 February 2006
- [`ImageSUR.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/TamaSoft/ImageSUR.cs)
- [ExtractData, `LostChild.cpp`](https://github.com/lioncash/ExtractData/blob/e42dde4e96f00be68ac36f1b5b09b4a3211bd10a/Extract/LostChild.cpp)
