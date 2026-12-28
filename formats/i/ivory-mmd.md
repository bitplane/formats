---
id: ivory-mmd
name: "Ivory MMD picture"
also_known_as: ["MMD", "MOE"]
kinds: ["raster"]
extensions: ["moe"]
mime_types: []
platforms: ["Windows"]
developers: ["Ivory"]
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

# Ivory MMD picture

A packed picture with 256 colours from games made with what GARbro calls the Ivory engine. Pairs of pixels are plain or copied from one of 15 places nearby.

## How to recognise it

The file starts with `MMD` and the byte 1A (hex).

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageMMD.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Ivory/ImageMMD.cs). A search of public code found only ports of this reader.

## Samples

None recorded yet.

## Original software

Not found: archive.org was searched for Triangle Heart (1998) and Happy Breeding, games by Ivory. The web archive has no copies of ivory-soft.com.

## Related formats

- [Ivory MOE and SHW picture](../i/ivory-moe.md): other files with this ending
- [Ivory SG picture](../i/ivory-sg.md): the later format

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | `MMD`, 1A |
| 0x04 | 2 | width |
| 0x06 | 2 | height |
| 0x08 | 4 | size of part 1, the flags |
| 0x0C | 4 | size of parts 1 and 2 together |
| 0x10 | 4 | size of part 3, the plain pixels |
| 0x14 | 4 | number of colours |
| 0x18 | | part 1, part 2, part 3, then the palette of red, green, blue |

The reader keeps a row of code bytes, one for every four pixels, zero at the start. For each code byte of a picture row it takes one bit of part 1, top bit first. If the bit is 1, the code byte is XORed with the next byte of part 2; if it is 0, it stays as it was in the row above.

Each half of the code byte, high half first, then gives two pixels. 0 means that they are the next two bytes of part 3. The other values say where they are copied from:

| Value | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Pixels to the left | 2 | 4 | 8 | 0 | 2 | 0 | 2 | 4 | 0 | 2 | 4 | 0 | 2 | 4 | 0 |
| Rows up | 0 | 0 | 0 | 1 | 1 | 2 | 2 | 2 | 4 | 4 | 4 | 8 | 8 | 8 | 16 |

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [GARbro, `ImageMMD.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Ivory/ImageMMD.cs)
