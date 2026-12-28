---
id: nags-ngp
name: "NAGS NGP picture"
also_known_as: []
kinds: ["raster"]
extensions: ["ngp"]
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

# NAGS NGP picture

A zlib-packed picture of the Japanese visual novel engine NAGS.

## How to recognise it

The file starts with `NGP ` (with a space).

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageNGP.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Nags/ImageNGP.cs)

## Samples

None recorded yet.

## Original software

Not found. archive.org was searched on 28 December 2026 for the engine and for the maker that GARbro names, Trouble Trap Laboratory.

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | `NGP ` |
| 0x12 | 4 | packed length |
| 0x16 | 4 | width |
| 0x1A | 4 | height |
| 0x1E | 2 | bytes per pixel: 1, 3 or 4 |
| 0x100 | 4 | length after unpacking |
| 0x104 | | pixels, packed with zlib |

The meaning of the other bytes isn't known. A pixel is one grey byte, or blue, green, red, or blue, green, red, alpha. The top row comes first, and rows aren't filled up.

## Open questions and notes

- A search of public code found only ports of this reader.

## Sources

- Date: no source
- [GARbro, `ImageNGP.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Nags/ImageNGP.cs)
