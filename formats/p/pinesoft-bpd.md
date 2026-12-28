---
id: pinesoft-bpd
name: "PineSoft BPD picture"
also_known_as: ["BPD"]
kinds: ["raster"]
extensions: ["bpd"]
mime_types: []
platforms: ["Windows"]
developers: ["PineSoft"]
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

# PineSoft BPD picture

A plain picture with 32 bits per pixel from the visual novel maker PineSoft.

## How to recognise it

The file starts with `BPD` and a zero.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageBPD.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/PineSoft/ImageBPD.cs): header and pixels

## Samples

None recorded yet.

## Original software

Not found. The titles and makers on archive.org gave no game of PineSoft, and the web archive's list for pinesoft.co.jp could not be read.

## Related formats

None known.

## Technical specification

- 0x00, 4 bytes: `BPD`, 0
- 0x04, 2 bytes: width, low byte first
- 0x06, 2 bytes: height, low byte first
- 0x08: pixels: blue, green, red, opacity; the top row first

## Open questions and notes

- A search of public code found only ports of this reader.

## Sources

- Date: no source
- [GARbro, `ImageBPD.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/PineSoft/ImageBPD.cs)
