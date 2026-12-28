---
id: des98-picture
name: "DES98 picture"
also_known_as: ["DES98"]
kinds: ["raster"]
extensions: []
mime_types: []
platforms: ["NEC PC-98"]
developers: ["Desire"]
first_released: "<=1994"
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

# DES98 picture

A picture with 16 colours of the PC-98 engine DES98, used by the visual novel maker Desire. The pixels are packed as in the format Pi.

## How to recognise it

There is no signature and no known ending. Width and height come first: the width can be divided by 8 and is at most 640, and the height is at most 400.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageDES.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Desire/ImageDES.cs): the header
- [GARbro, `ImageG.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/System98/ImageG.cs): the unpacking, shared with other formats

## Samples

None recorded yet.

## Original software

- [H+](https://archive.org/details/h-plus-pc98), Desire, 23 July 1994, for the PC-98. Whether it holds pictures of this kind was not checked

## Related formats

- [Pi (image format)](../p/pi-image-format.md): the same packing with a full header
- [System-98 G picture](../s/system-98-g.md), [Desire DPC picture](../d/desire-dpc.md), [Tiare GRA](../t/tiare-gra.md): the same packing with other headers

## Technical specification

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 2 | width, high byte first |
| 0x02 | 2 | height, high byte first |
| 0x04 | 48 | 16 colours of red, green, blue, one byte each |
| 0x34 | | pixels, packed as described at [Pi (image format)](../p/pi-image-format.md) |

## Open questions and notes

- The year is that of the oldest game named in the source of GARbro.
- A search of public code found only ports of this reader.

## Sources

- [GARbro, `ImageDES.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Desire/ImageDES.cs)
- [GARbro, `ImageG.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/System98/ImageG.cs)
