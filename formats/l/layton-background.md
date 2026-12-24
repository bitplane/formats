---
id: layton-background
name: "Professor Layton background (.arc, .bgx, .arb)"
also_known_as: []
kinds: ["raster"]
extensions: ["arc", "bgx", "arb"]
mime_types: []
platforms: ["Nintendo DS"]
developers: ["Level-5"]
first_released: "<=2007"
date_basis: "sourced limit: the year of the first game, [Wikipedia](https://en.wikipedia.org/wiki/Professor_Layton_and_the_Curious_Village)"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# Professor Layton background (.arc, .bgx, .arb)

Full pictures of the Professor Layton games for the Nintendo DS, for example the backgrounds of scenes and puzzles. The ending `.arc` is also used for the [animations](../l/layton-animation.md) of the same games.

## How to recognise it

There is no signature. The first 4 bytes are a small number from 1 to 4, and the packed data starts at offset 4.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [LaytonEditor](https://github.com/C3RV1/LaytonEditor/blob/8c57f449798caaa4ffd2d711f9624854daa96915/formats/graphics/bg.py) (Python) | editor for the second game, reads and writes the pictures |
| [Tinke](https://github.com/pleonex/tinke/blob/3263fc2baeea40c847e5267f826730210864fb8c/Plugins/LAYTON/LAYTON/Bg.cs) (Windows, C#) | shows and writes them. The program is no longer maintained |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- LaytonEditor: [`bg.py`](https://github.com/C3RV1/LaytonEditor/blob/8c57f449798caaa4ffd2d711f9624854daa96915/formats/graphics/bg.py) for the picture and [`__init__.py`](https://github.com/C3RV1/LaytonEditor/blob/8c57f449798caaa4ffd2d711f9624854daa96915/formats/compression/__init__.py) for the packing
- Tinke: [`Bg.cs`](https://github.com/pleonex/tinke/blob/3263fc2baeea40c847e5267f826730210864fb8c/Plugins/LAYTON/LAYTON/Bg.cs)

## Samples

None recorded yet.

## Original software

- Professor Layton and the Curious Village and later games of the series

## Related formats

- [Professor Layton animation (.arc, .arj)](../l/layton-animation.md): figures and parts of the screen in the same games

## Technical specification

Numbers have the low byte first. The first 4 bytes tell how the rest is packed. All methods are those built into the console:

| Number | Method |
|---|---|
| 1 | run lengths |
| 2 | LZ10 |
| 3 | Huffman, 4 bits |
| 4 | Huffman, 8 bits |

Unpacked data:

| Part | Size | Meaning |
|---|---|---|
| number of colours | 4 | |
| colours | 2 each | 5 bits each, red lowest. Colour 0 is transparent |
| number of tiles | 4 | |
| tiles | 64 each | 8 × 8 pixels, 1 byte for each pixel, row by row |
| width | 2 | in tiles |
| height | 2 | in tiles |
| map | 2 for each place | number of the tile, row by row from the top |

## Open questions and notes

- LaytonEditor takes the whole 2 bytes of a map entry as the tile number. Tinke reads them like the usual map entries of the console, with bits for mirrored tiles and for a palette.
- LaytonEditor takes `.arb` files as not packed at all, so that they start with the number of colours. Tinke unpacks all three kinds in the same way.
- LaytonEditor names Tinke among the projects that helped it, so the two may not be independent.

## Sources

- [Wikipedia: Professor Layton and the Curious Village](https://en.wikipedia.org/wiki/Professor_Layton_and_the_Curious_Village): maker and year
- [`bg.py`](https://github.com/C3RV1/LaytonEditor/blob/8c57f449798caaa4ffd2d711f9624854daa96915/formats/graphics/bg.py)
- [`__init__.py`](https://github.com/C3RV1/LaytonEditor/blob/8c57f449798caaa4ffd2d711f9624854daa96915/formats/compression/__init__.py)
- [`Bg.cs`](https://github.com/pleonex/tinke/blob/3263fc2baeea40c847e5267f826730210864fb8c/Plugins/LAYTON/LAYTON/Bg.cs)
