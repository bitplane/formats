---
id: system-98-g
name: "System-98 G picture"
also_known_as: ["G"]
kinds: ["raster"]
extensions: ["g"]
mime_types: []
platforms: ["NEC PC-98"]
developers: ["Four-Nine"]
first_released: "<=1995"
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

# System-98 G picture

A picture with 16 colours of the PC-98 engine System-98, used in games of the maker Four-Nine. The pixels are packed as in the format Pi.

## How to recognise it

There is no signature. Files end in `.g` or have no ending. The width at offset 6 can be divided by 8 and is at most 640, and the height is at most 400.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageG.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/System98/ImageG.cs): header and unpacking

## Samples

None recorded yet.

## Original software

- [Lilith](https://archive.org/details/lilith-pc98), Four-Nine, 16 December 1995, NEC PC-9801: images of the 5 floppy disks

## Related formats

- [Pi (image format)](../p/pi-image-format.md): the same packing with a full header
- [DES98 picture](../d/des98-picture.md), [Desire DPC picture](../d/desire-dpc.md), [Tiare GRA](../t/tiare-gra.md): the same packing with other headers
- [HyperWorks G picture](../h/hyperworks-g.md): another format with this ending

## Technical specification

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 6 | not known |
| 0x06 | 2 | width, high byte first |
| 0x08 | 2 | height, high byte first |
| 0x0A | 48 | 16 colours of red, green, blue, one byte each |
| 0x3A | | pixels, packed as described at [Pi (image format)](../p/pi-image-format.md) |

## Open questions and notes

- The year is that of the oldest game named in the source of GARbro.
- A search of public code found only ports of this reader.

## Sources

- [GARbro, `ImageG.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/System98/ImageG.cs)
