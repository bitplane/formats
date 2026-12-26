---
id: layton-animation
name: "Professor Layton animation (.arc, .arj)"
also_known_as: []
kinds: ["animation", "game graphics, sprite or bitmap font"]
extensions: ["arc", "arj"]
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
needs: ["samples", "specification"]
---

# Professor Layton animation (.arc, .arj)

Figures, buttons and other moving parts of the Professor Layton games for the Nintendo DS. A file holds a set of pictures, one palette and a list of named animations.

## How to recognise it

There is no signature. The first 4 bytes tell how the rest is packed, like in the [backgrounds](../l/layton-background.md).

## Versions and variants

| Ending | Difference |
|---|---|
| `.arc` | the pixels of each part are stored in rows |
| `.arj` | the pixels are stored in tiles of 8 × 8, and the number of colours is in the head |

## What opens it

| Program | What it does |
|---|---|
| [LaytonEditor](https://github.com/C3RV1/LaytonEditor/blob/8c57f449798caaa4ffd2d711f9624854daa96915/formats/graphics/ani.py) (Python) | editor for the second game, reads and writes them |
| [Tinke](https://github.com/pleonex/tinke/blob/3263fc2baeea40c847e5267f826730210864fb8c/Plugins/LAYTON/LAYTON/Ani.cs) (Windows, C#) | shows and writes them. The program is no longer maintained |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- LaytonEditor: [`ani.py`](https://github.com/C3RV1/LaytonEditor/blob/8c57f449798caaa4ffd2d711f9624854daa96915/formats/graphics/ani.py)
- Tinke: [`Ani.cs`](https://github.com/pleonex/tinke/blob/3263fc2baeea40c847e5267f826730210864fb8c/Plugins/LAYTON/LAYTON/Ani.cs)

## Samples

None recorded yet.

## Original software

- Professor Layton and the Curious Village and later games of the series

## Related formats

- [Professor Layton background (.arc, .bgx, .arb)](../l/layton-background.md): the full pictures of the same games, also with the packing methods

## Technical specification

Numbers have the low byte first. After unpacking:

| Part | Size | Meaning |
|---|---|---|
| number of pictures | 2 | |
| depth | 2 | 3: 16 colours. Other values: 256 colours |
| number of colours | 4 | only in `.arj` |
| pictures | | see below |
| number of colours | 4 | only in `.arc` |
| colours | 2 each | 5 bits each, red lowest. Colour 0 is transparent |
| unknown | 30 | |
| number of animations | 4 | |
| names | 30 each | text with zero bytes at the end |
| animations | | number of steps (4 bytes), then three lists of 4-byte numbers: next step, duration, picture |

**Picture**: width, height, number of parts and an unused field, 2 bytes each. The parts follow:

| Field | Size | Meaning |
|---|---|---|
| place in the whole | 2 + 2 | x and y, only in `.arj`. Not used by the readers |
| x, y | 2 + 2 | place in the picture |
| width, height | 2 + 2 | as a power of two: 8 << n |
| pixels | | 1 byte each, or half a byte with the left pixel in the low half |

Parts can stick out over the edge of the picture. What is outside is cut off.

**End of the file.** LaytonEditor reads more data if the number 0x1234 follows: 16 names of 16 bytes for variables, 8 rows of 16 values of 2 bytes, then for all animations the x, the y (2 bytes each) and the animation number (1 byte) of a second figure, and at last its file name in 128 bytes.

## Open questions and notes

- Tinke calls the durations unknown and keeps the end of the file as it is.
- LaytonEditor names Tinke among the projects that helped it, so the two may not be independent.
- Still to find: meaning of the 30 bytes after the palette

## Sources

- [Wikipedia: Professor Layton and the Curious Village](https://en.wikipedia.org/wiki/Professor_Layton_and_the_Curious_Village): maker and year
- [`ani.py`](https://github.com/C3RV1/LaytonEditor/blob/8c57f449798caaa4ffd2d711f9624854daa96915/formats/graphics/ani.py)
- [`Ani.cs`](https://github.com/pleonex/tinke/blob/3263fc2baeea40c847e5267f826730210864fb8c/Plugins/LAYTON/LAYTON/Ani.cs)
