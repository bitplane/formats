---
id: aaru-bm2
name: "Aaru BM2 picture"
also_known_as: ["BM2A"]
kinds: ["raster"]
extensions: ["bm2"]
mime_types: []
platforms: ["Windows"]
developers: ["Aaru"]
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

# Aaru BM2 picture

A picture of the visual novel maker Aaru, with an opacity value for every pixel. It isn't packed.

## How to recognise it

The file starts with `BM2A`.

## Versions and variants

Two kinds: with a palette (8 bits) and in full colour (24 bits). Both store the opacity as an extra byte.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows both kinds |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageBM2.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Aaru/ImageBM2.cs): header and pixels

## Samples

None recorded yet.

## Original software

- [Rare Vintage Windows Eroge Collection](https://archive.org/details/eroge94-02), games for adults, for Windows, among them two by Aaru: Zest to fantasy (April 1997) and Rabid Helix (July 1997)

Whether they hold files of this kind was not checked. The address of the maker's site was not found. archive.org was also searched for Koutei Heika ni Narou! and Naked Edge in December 2026, without a find.

## Related formats

- [BAG4 BM2](../b/bag4-bm2.md): another format with this ending

## Technical specification

All numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | `BM2A` |
| 0x04 | 4 | not known |
| 0x08 | 2 | bits per pixel: 8 or 24 |
| 0x0A | 4 | x, y on the screen, 2 bytes each, signed |
| 0x0E | 4 | width, height, 2 bytes each |
| 0x12 | 4 | not known |
| 0x16 | | palette or pixels |

- 8 bits: 256 colours of blue, green, red and an unused byte. Then two bytes per pixel: opacity, number of the colour.
- 24 bits: four bytes per pixel: opacity, blue, green, red.

The top row comes first.

## Open questions and notes

- A search of public code found only ports of this reader.

## Sources

- Date: no source
- [GARbro, `ImageBM2.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Aaru/ImageBM2.cs)
