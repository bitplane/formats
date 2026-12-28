---
id: ruri-kbm
name: "Ruri System KBM picture"
also_known_as: ["KBM"]
kinds: ["raster"]
extensions: ["kbm"]
mime_types: []
platforms: ["Windows"]
developers: ["Ruri"]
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

# Ruri System KBM picture

A BMP picture behind a header of 256 bytes, from Windows visual novels made with Ruri System.

## How to recognise it

The file starts with `KBM`, and `BM` stands at offset 0x100.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageKBM.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Ruri/ImageKBM.cs): the place of the bitmap

## Samples

None recorded yet.

## Original software

Not found. No game with Ruri System is named by GARbro, and the titles on archive.org gave nothing for the name.

## Related formats

None known.

## Technical specification

| Offset | Size | Meaning |
|---|---|---|
| 0x000 | 3 | `KBM` |
| 0x003 | 253 | not known |
| 0x100 | | a whole [BMP](../b/bmp.md) file |

## Open questions and notes

- A search of public code found only ports of this reader.

## Sources

- Date: no source
- [GARbro, `ImageKBM.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Ruri/ImageKBM.cs)
