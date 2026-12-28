---
id: west-gate-nbmp
name: "West Gate NBMP picture"
also_known_as: ["NBMP"]
kinds: ["raster"]
extensions: ["nbmp"]
mime_types: []
platforms: ["Windows"]
developers: ["West Gate"]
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

# West Gate NBMP picture

A Windows bitmap with a short signature in place of the usual file header, from Windows visual novels of the maker West Gate.

## How to recognise it

The file starts with `NBMP`, then `28 00 00 00`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageNBMP.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/WestGate/ImageNBMP.cs): the whole format

## Samples

None recorded yet.

## Original software

- [Mahjong Mokushiroku Remix](https://archive.org/details/mahjong-mokushiroku-remix), West Gate, 2000, Windows, for adults. Not checked that it has this format. Changed copy: patched for newer Windows and with menus in English; no unchanged copy was found

## Related formats

None known.

## Technical specification

After `NBMP` the 40-byte header of a [BMP](../b/bmp.md) file follows. GARbro uses these fields, all with the low byte first:

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | `NBMP` |
| 0x04 | 4 | 40, the length of the bitmap header |
| 0x08 | 4 | width |
| 0x0C | 4 | height |
| 0x12 | 2 | bits per pixel: 8, 24 or 32 |
| 0x2C | 1024 | only with 8 bits: 256 colours, blue, green, red, one unused byte |
| then | | pixels |

Pixels are blue, green, red, and with 32 bits one unused byte. The bottom row comes first. Rows are filled up to a multiple of 4 bytes.

## Open questions and notes

- A search of public code found only ports of this reader.

## Sources

- Date: no source
- [GARbro, `ImageNBMP.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/WestGate/ImageNBMP.cs)
