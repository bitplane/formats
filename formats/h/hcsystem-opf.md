---
id: hcsystem-opf
name: "hcsystem OPF picture"
also_known_as: ["OPF"]
kinds: ["raster"]
extensions: ["opf"]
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
needs: ["date", "samples", "original software"]
---

# hcsystem OPF picture

A plain bitmap from hcsystem, an engine for Japanese visual novels on Windows.

## How to recognise it

The file starts with `OPF` and a space.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageOPF.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/HCSystem/ImageOPF.cs). A search of public code found only ports of this reader.
- [Crass, `hcsystem.txt`](https://github.com/shangjiaxuan/Crass-source/blob/4aff113b98fc39fb85f64501ab47c580df779a3d/crass-0.4.14.1/documentation/en/hcsystem.txt): notes of a second reader on the pictures of kind OPF and OP2

## Samples

None recorded yet.

## Original software

Not found. Neither GARbro nor Crass names a game or the maker of the engine, so there was no name to search for; archive.org has nothing under "hcsystem" (on 28 December 2026).

## Related formats

None known.

## Technical specification

All numbers have four bytes, low byte first.

| Offset | Meaning |
|---|---|
| 0x00 | `OPF` and a space |
| 0x04 | width |
| 0x08 | height |
| 0x0C | bits per pixel: 24 or 32 |
| 0x10 | bytes in a row |
| 0x14 | place of the pixels, at least 0x20 |
| 0x18 | size of the pixels |

The pixels aren't packed: blue, green, red and, with 32 bits, alpha, top row first.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [GARbro, `ImageOPF.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/HCSystem/ImageOPF.cs)
