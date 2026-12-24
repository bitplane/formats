---
id: frontwing-fg
name: "FrontWing FG picture"
also_known_as: ["FG", "FWGI", "FWEI"]
kinds: ["raster"]
extensions: ["fg", "fge"]
mime_types: []
platforms: ["Windows"]
developers: ["FrontWing"]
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

# FrontWing FG picture

A picture of the Japanese maker FrontWing. It is a small header with a BMP file inside. In a second form the file is cut up, and parts of it lie in a companion file with the ending `.fge`.

## How to recognise it

The file starts with `FWGI` or, in the cut form, with `FWEI`.

## Versions and variants

| Signature | Contents |
|---|---|
| `FWGI` | the picture in one file |
| `FWEI` | needs the file with the same name and the ending `.fge` |

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows both forms |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageFG.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/FrontWing/ImageFG.cs): the only reader found. A search of public code found only ports of this reader.

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [BMP](../b/bmp.md): the picture inside

## Technical specification

All numbers have the low byte first and are four bytes long.

**FWGI:**

| Offset | Meaning |
|---|---|
| 0x00 | `FWGI` |
| 0x04 | 1 |
| 0x0C | x position |
| 0x10 | y position |
| 0x1C | width |
| 0x20 | height |
| 0x128 | place of the BMP, less 4 |
| 0x12C | length of the BMP |

**FWEI.** The `.fge` file is 0x818 bytes long:

| Offset | Meaning |
|---|---|
| 0x000 | size of the first part |
| 0x004 | the first part |
| 0x404 | place of the second part in the finished file |
| 0x408 | size of the second part |
| 0x40C | the second part |
| 0x810 | not 0: the finished file is packed with zlib |

The file is put together from the first part, then the `.fg` file from its byte 5 on until the place of the second part is reached, then the second part, then the rest of the `.fg` file. Unpacked if necessary, the result is a FWGI file.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [GARbro, `ImageFG.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/FrontWing/ImageFG.cs)
