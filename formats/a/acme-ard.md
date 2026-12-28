---
id: acme-ard
name: "Acme ARD picture"
also_known_as: ["ARD"]
kinds: ["raster"]
extensions: ["ard"]
mime_types: []
platforms: ["Windows"]
developers: ["Acme"]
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

# Acme ARD picture

A screen of 640 × 480 pixels with opacity, used in visual novels of the Japanese maker Acme. The file has no header.

## How to recognise it

Only the ending `.ard` and the length can tell: the file is always 1,228,800 bytes long, that is 640 × 480 × 4.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows it, if the ending and the length are right |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageARD.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Acme/ImageARD.cs): size and order of the bytes

## Samples

None recorded yet.

## Original software

None found. In December 2026 archive.org was searched for "Acme" and the names of two of its games. The address of the maker's site was not found.

## Related formats

- [Acme PMG picture](../a/acme-pmg.md): the packed format of the same maker

## Technical specification

Four bytes per pixel: opacity, blue, green, red. 640 pixels per row, 480 rows, the top row first.

## Open questions and notes

- The year is that of the oldest game named in the source of GARbro.
- A search of public code found only ports of this reader.

## Sources

- [GARbro, `ImageARD.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Acme/ImageARD.cs)
