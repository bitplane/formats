---
id: hypatia-wbm
name: "Hypatia WBM picture"
also_known_as: ["WBM"]
kinds: ["raster"]
extensions: ["wbm", "dat"]
mime_types: []
platforms: ["Windows"]
developers: []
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

# Hypatia WBM picture

A plain bitmap with 256 colours from Hypatia, an engine for Japanese games on Windows. Its palette is in another file.

## How to recognise it

The file starts with `!WBM`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageWBM.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Hypatia/ImageWBM.cs). A search of public code found only ports of this reader.

## Samples

None recorded yet.

## Original software

Not found. GARbro names no game; under the name Hypatia archive.org has only another program (on 28 December 2026).

## Related formats

- [Kogado LSG picture](../k/kogado-lsg.md): GARbro keeps it in the same group

## Technical specification

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | `!WBM` |
| 0x04 | 2 | width, low byte first |
| 0x06 | 2 | height, low byte first |
| 0x08 | 4 | meaning not known |
| 0x0C | | pixels: one byte each, the number of a colour, top row first |

The palette is in the file `data.act` in the same place: 256 colours of red, green and blue, one byte each.

## Open questions and notes

- Another engine has pictures with the same ending: those of Wild Bug start with `WPX` and `BMP`.

## Sources

- Date: no source
- [GARbro, `ImageWBM.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Hypatia/ImageWBM.cs)
