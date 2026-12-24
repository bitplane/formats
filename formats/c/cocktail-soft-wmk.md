---
id: cocktail-soft-wmk
name: "Cocktail Soft WMK mask"
also_known_as: ["WMK"]
kinds: ["raster"]
extensions: ["wmk"]
mime_types: []
platforms: ["Windows"]
developers: ["Cocktail Soft"]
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

# Cocktail Soft WMK mask

A plain mask with one grey byte per pixel, that GARbro names after Cocktail Soft and keeps with the formats of F&C.

## How to recognise it

There is no signature. The file is exactly 16 bytes longer than width × height.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageWMK.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/FC01/ImageWMK.cs): the only reader found. A search of public code found only ports of this reader.

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [F&C WM2 mask](../f/f-and-c-wm2.md): a mask that GARbro keeps in the same group

## Technical specification

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | width, low byte first |
| 4 | 4 | height, low byte first |
| 8 | width × height | the pixels, top row first |
| after them | 8 | not known; the reader only counts them |

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [GARbro, `ImageWMK.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/FC01/ImageWMK.cs)
