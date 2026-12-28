---
id: project-myu-gam
name: "Project-μ GAM picture"
also_known_as: ["GAM"]
kinds: ["raster"]
extensions: ["gam"]
mime_types: []
platforms: ["Windows"]
developers: ["Project-μ"]
first_released: "<=2003"
date_basis: "sourced limit: the year of the game"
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

# Project-μ GAM picture

A BMP file packed in an LZ way, from Windows visual novels of Project-μ and Lakshmi.

## How to recognise it

The file starts with `GAM` and a zero.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageGAM.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/ProjectMyu/ImageGAM.cs): the packing, with the date

## Samples

None recorded yet.

## Original software

Not found. The titles on archive.org have none of the games that are known to use it (Gin no Hebi Kuro no Tsuki, 2003, and a game by Lakshmi, 2004), and the web archive's list for project-myu.com is empty.

## Related formats

- [Project-μ KGR picture](../p/project-myu-kgr.md): another picture of this maker

## Technical specification

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | `GAM`, 0 |
| 0x04 | 4 | not known |
| 0x08 | | packed data |

The unpacked data are a whole [BMP](../b/bmp.md) file.

Two bytes, the low one first, hold 16 flags. They are used from the lowest bit up.

- 0: one plain byte.
- 1: a copy of earlier bytes. A byte with the distance follows, then a byte with the length. Both count bytes and are used as they are. Distance 1 is the byte before. Distance 0 is 256 bytes back.

Distances reach back 256 bytes at most. Before the start of the data everything counts as zero.

## Open questions and notes

- The year is that of the oldest game named in the source of GARbro.
- A search of public code found only ports of this reader.

## Sources

- [GARbro, `ImageGAM.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/ProjectMyu/ImageGAM.cs)
