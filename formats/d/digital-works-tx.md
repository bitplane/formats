---
id: digital-works-tx
name: "Digital Works TX texture"
also_known_as: ["TX"]
kinds: ["raster", "texture"]
extensions: ["tx", "tmx"]
mime_types: []
platforms: ["Windows"]
developers: ["Digital Works"]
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
needs: ["date", "samples", "documentation"]
---

# Digital Works TX texture

A picture made of blocks of 256 x 256 pixels, from visual novels that use the engine of Digital Works.

## How to recognise it

Starts with `TX`. The byte at 6 is 1, 2, 3 or 4, the number of bytes for each pixel.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageTX.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/DigitalWorks/ImageTX.cs). A search of public code found only ports of this reader.

## Samples

None recorded yet.

## Original software

- [Magical Tale](https://archive.org/details/img-1290_202408), Patissier, May 2005, for Windows. Whether it holds pictures of this kind was not checked

## Related formats

- [TIM2](../t/tim2.md): the other picture format in this engine's archives, according to GARbro

## Technical specification

Low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | `TX` |
| 2 | 2 | blocks across |
| 4 | 2 | blocks down |
| 6 | 1 | bytes for each pixel |
| 16 | | the pixels |

The other bytes of the header are not read. The picture is 256 x the blocks across wide and 256 x the blocks down high. The blocks follow each other from left to right and then down; each has 256 rows of 256 pixels. The size of the drawing inside is not stored.

With one byte for each pixel, a palette of 256 entries of B, G, R, alpha comes after all the blocks.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [GARbro, `ImageTX.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/DigitalWorks/ImageTX.cs)
