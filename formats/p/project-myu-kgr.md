---
id: project-myu-kgr
name: "Project-μ KGR picture"
also_known_as: ["KGR"]
kinds: ["raster"]
extensions: ["kgr"]
mime_types: []
platforms: ["Windows"]
developers: ["Project-μ"]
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

# Project-μ KGR picture

A bitmap with an unreliable BMP header, from Windows visual novels of Project-μ.

## How to recognise it

The file starts with `BM` like a [BMP](../b/bmp.md). GARbro goes by the ending `.kgr`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageKGR.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/ProjectMyu/ImageKGR.cs): the fields it uses, and the pixels

## Samples

None recorded yet.

## Original software

Not found. The titles on archive.org have no game of Project-μ, and the web archive's list for project-myu.com is empty.

## Related formats

- [Project-μ GAM picture](../p/project-myu-gam.md): another picture of this maker

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 2 | `BM` |
| 0x12 | 4 | width |
| 0x16 | 4 | height |
| 0x1C | 2 | bits per pixel: 16 or 24 |
| 0x36 | | pixels |

16 bits hold 5, 6 and 5 bits for red, green and blue. 24 bits are blue, green, red. The bottom row comes first. Rows are not filled up to a multiple of 4 bytes, unlike in a real BMP.

## Open questions and notes

- GARbro calls it an "obfuscated bitmap" and reads no other fields. It doesn't say what is wrong with them.
- A search of public code found only ports of this reader.

## Sources

- Date: no source
- [GARbro, `ImageKGR.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/ProjectMyu/ImageKGR.cs)
