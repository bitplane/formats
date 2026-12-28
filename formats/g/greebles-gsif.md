---
id: greebles-gsif
name: "Greebles GSIF picture"
also_known_as: ["GSIF"]
kinds: ["game graphics, sprite or bitmap font", "raster"]
extensions: ["rsrc"]
mime_types: []
platforms: ["Classic Mac OS"]
developers: ["Stairways Software"]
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

# Greebles GSIF picture

Pictures with 256 colours of the Macintosh game Greebles. Each row is packed on its own, with runs, plain pixels and short blocks that use only two or four colours.

## How to recognise it

The resource type is `GSIF`, and the data starts with the same four letters.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| resource_dasm | tools for Macintosh resources (C++); `render_sprite --GSIF` saves the picture. It needs a colour table (`pltt`) from the game |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [resource_dasm, `Greebles-GSIF.cc`](https://github.com/fuzziqersoftware/resource_dasm/blob/fc793422dd3cb5740aca4a7a81307de028c888f7/src/SpriteDecoders/Greebles-GSIF.cc): the decoder

## Samples

None recorded yet.

## Original software

- [Greebles](https://www.macintoshrepository.org/5473-greebles), Stairways Software, 1997, Classic Mac OS
- [Greebles, copy from Tucows](https://archive.org/details/tucows_205596_Greebles), 1998, `greebles.sit` (1,242,708 bytes)

## Related formats

- [Dark Castle colour pictures (DC2)](../d/dark-castle-dc2.md): another format with blocks of two and four colours

## Technical specification

Numbers have the high byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `GSIF` |
| 4 | 2 | width |
| 6 | 2 | height |
| 8 | | the rows from the top |

A row is the 16-bit size of its packed data, then the data. Commands n in hexadecimal, a pixel is one byte:

| Command | Meaning |
|---|---|
| 00 to 3F | copy the next n + 1 pixels |
| 40 to 5F | n − 3F blocks of 8 pixels with two colours: two bytes with the colours, then one byte for each block |
| 60 to 7E | n − 5D blocks of 4 pixels with four colours: four bytes with the colours, then one byte for each block, 2 bits per pixel |
| 7F | like the line above. The next byte + 22 is the number of blocks, and the colours follow |
| 80 to FA | write the next byte n − 7D times |
| FB to FF | long run: the length is (n − FB) × 100 + the next byte + 7E. The colour follows |

In the blocks the highest bits belong to the leftmost pixel, and 0 is the first colour.

## Open questions and notes

None recorded yet.

## Sources

- Date: [TidBITS, 10 November 1997](https://tidbits.com/1997/11/10/stairways-software-releases-greebles-2/). Also the maker
- [resource_dasm, `README.md`](https://github.com/fuzziqersoftware/resource_dasm/blob/fc793422dd3cb5740aca4a7a81307de028c888f7/README.md): resource type and colour table
- [resource_dasm, `Greebles-GSIF.cc`](https://github.com/fuzziqersoftware/resource_dasm/blob/fc793422dd3cb5740aca4a7a81307de028c888f7/src/SpriteDecoders/Greebles-GSIF.cc)
