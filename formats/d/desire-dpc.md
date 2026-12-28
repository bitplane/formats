---
id: desire-dpc
name: "Desire DPC picture"
also_known_as: ["DPC"]
kinds: ["raster"]
extensions: ["dpc"]
mime_types: []
platforms: ["NEC PC-98"]
developers: ["Desire"]
first_released: "<=1997"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "documentation"]
---

# Desire DPC picture

A picture with 16 colours for the PC-98 from the visual novel maker Desire. The pixels are packed as in the format Pi.

## How to recognise it

There is no signature. GARbro goes by the ending `.dpc`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageDPC.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Desire/ImageDPC.cs): header and palette
- [GARbro, `ImageG.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/System98/ImageG.cs): the unpacking, shared with other formats

## Samples

None recorded yet.

## Original software

- [Yuugiri: Ningyoushi no Isan](https://archive.org/details/yuugiri-pc98), Desire, 23 August 1996 by the item, for the PC-98. Whether it holds pictures of this kind was not checked

## Related formats

- [Pi (image format)](../p/pi-image-format.md): the same packing with a full header
- [DES98 picture](../d/des98-picture.md): the older format of the same maker

## Technical specification

All numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 32 | 16 colours of 2 bytes each |
| 0x20 | 4 | x, y on the screen, 2 bytes each |
| 0x24 | 2 | width |
| 0x26 | 2 | height |
| 0x28 | | pixels, packed as described at [Pi (image format)](../p/pi-image-format.md) |

A colour has green in bits 12 to 15, red in 7 to 10 and blue in 2 to 5. If bit 0 is set, the colour is clear.

## Open questions and notes

- The year is that of the oldest game named in the source of GARbro.
- A search of public code found only ports of this reader.

## Sources

- [GARbro, `ImageDPC.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Desire/ImageDPC.cs)
- [GARbro, `ImageG.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/System98/ImageG.cs)
