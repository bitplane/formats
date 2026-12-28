---
id: pnx-xored-png
name: "PNX scrambled PNG"
also_known_as: ["PNX"]
kinds: ["raster"]
extensions: ["pnx"]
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

# PNX scrambled PNG

A [PNG](../p/png.md) file in which every byte was XORed with the same number. It comes from Japanese games; GARbro doesn't name a maker.

## How to recognise it

There is no fixed signature, but the first byte gives the number away: a PNG file starts with 89 50 4E 47, so XORing the first byte with 89 (hex) gives the key, and the next three bytes must fit it.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImagePNX.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/ImagePNX.cs). A search of public code found only ports of this reader.

## Samples

None recorded yet.

## Original software

Not found. GARbro names no game or maker, so there was no name to search for.

## Related formats

- [Zenos PNX picture](../z/zenos-pnx.md): other files with this ending
- [PSM picture](../p/psm-png.md): another changed PNG file

## Technical specification

XOR all bytes with the key. The result is a PNG file.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [GARbro, `ImagePNX.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/ImagePNX.cs)
