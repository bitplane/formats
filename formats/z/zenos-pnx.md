---
id: zenos-pnx
name: "Zenos PNX picture"
also_known_as: ["PNX"]
kinds: ["raster"]
extensions: ["pnx"]
mime_types: []
platforms: ["Windows"]
developers: ["Zenos"]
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

# Zenos PNX picture

A [PNG](../p/png.md) file with a changed signature. GARbro lists it under the name Zenos.

## How to recognise it

The file starts with 89 50 4E 58 (hex), which is `PNX` behind the byte 89.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImagePNX.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Zenos/ImagePNX.cs). A search of public code found only ports of this reader.

## Samples

None recorded yet.

## Original software

Not found. archive.org was searched for the game and the maker.

## Related formats

- [PNX scrambled PNG](../p/pnx-xored-png.md): other files with this ending
- [PSM picture](../p/psm-png.md): another changed PNG file

## Technical specification

Put the eight bytes of a PNG signature (89 50 4E 47 0D 0A 1A 0A) in the place of the first eight bytes. The rest is a PNG file.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [GARbro, `ImagePNX.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Zenos/ImagePNX.cs)
