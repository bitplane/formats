---
id: ocarina-red
name: "Ocarina RED picture"
also_known_as: ["RED"]
kinds: ["raster"]
extensions: ["red"]
mime_types: []
platforms: ["Windows"]
developers: ["Ocarina"]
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

# Ocarina RED picture

A picture of 800 × 600 pixels with opacity, from the visual novel maker Ocarina. Only the clear parts are packed.

## How to recognise it

The file starts with `RE0` and a zero.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageRED.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Ocarina/ImageRED.cs): the packing

## Samples

None recorded yet.

## Original software

Not found. The title of the known game, Stay ~Anata no Tonari ni~, was searched on archive.org and with one web search. The web archive's lists of two likely addresses could not be read.

## Related formats

None known.

## Technical specification

The size isn't in the file. GARbro always takes 800 × 600 pixels.

From offset 4 on, read 4 bytes at a time:

- Not all zero: a pixel with blue, green, red, opacity.
- All zero: the next byte gives a number of clear pixels.

The top row comes first.

## Open questions and notes

- A search of public code found only ports of this reader.

## Sources

- Date: no source
- [GARbro, `ImageRED.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Ocarina/ImageRED.cs)
