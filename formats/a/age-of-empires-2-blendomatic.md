---
id: age-of-empires-2-blendomatic
name: "Age of Empires II blendomatic.dat"
also_known_as: ["blendomatic"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["dat"]
mime_types: []
platforms: ["Windows", "Classic Mac OS"]
developers: ["Ensemble Studios"]
first_released: "<=1999"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# Age of Empires II blendomatic.dat

Masks that let one kind of ground run softly into another in Age of Empires II, such as grass into sand. The one file `blendomatic.dat` has several sets of masks, each with 31 diamond-shaped tiles for all directions and corners.

## How to recognise it

There is no signature. The file normally starts with the numbers 9 and 31, and the first set starts with 2353 (4 bytes each, low byte first).

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [openage](https://github.com/SFTtech/openage) | an open rebuild of the engine; its converter turns the masks into pictures. Its repository has a file for AI helpers (`AGENTS.md`), and some commits are marked as written with one |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [openage: Blendomatic](https://simonsan.github.io/openage-webdocs/sphinx/doc/media/blendomatic.html): layout, a drawing of each of the 31 tiles and how the game mixes the ground
- [`blendomatic.py`](https://github.com/SFTtech/openage/blob/600a29efc622c575f92668ac98b6e09b2ef1843c/openage/convert/value_object/read/media/blendomatic.py): the reader of openage

## Samples

None recorded yet.

## Original software

- [Age of Empires II: The Age of Kings, trial](https://archive.org/details/aoe2-trial-1999), Microsoft, September 1999, for Windows
- [Age of Empires II: The Conquerors, trial](https://archive.org/details/AgeOfEmpiresIiTheConquerorsDemo), 2000, for Windows

None of them was opened for this page.

## Related formats

- [Age of Empires Graphics File](../a/age-of-empires-graphics-file.md): SLP, the pictures of the game

## Technical specification

Numbers have the low byte first.

| Size | Meaning |
|---|---|
| 4 | number of sets, normally 9 |
| 4 | t, the number of tiles in a set, normally 31 |

Then for each set:

| Size | Meaning |
|---|---|
| 4 | p, the number of pixels in a tile, normally 2353 |
| t | one byte for each tile, meaning not known |
| 4 × p | 32 masks with 1 bit for each pixel. They follow each other without a gap, so a mask can start inside a byte. The top bit comes first |
| t × p | t masks with 1 byte for each pixel |

A tile is a diamond, and only the pixels inside it are stored, row by row from the top. The first row has 1 pixel. Each row then has 4 more than the one before, up to 97 in the 25th row, and then 4 fewer each time, down to 1 in the 49th row. All rows are centred.

In the bit masks 1 means that the neighbour's ground is drawn at this pixel. The byte masks say how much of it: 128 is all of it, 0 to 127 are steps in between, and by the document 0 leaves the old ground.

## Open questions and notes

- Why there are 32 bit masks for 31 tiles is not known to the openage authors.
- openage turns a byte value v below 128 into (127 − v) × 2 for its own picture files, which is its own choice and not part of the format.

## Sources

- <https://en.wikipedia.org/wiki/Age_of_Empires_II>: year of the game
- [openage: Blendomatic](https://simonsan.github.io/openage-webdocs/sphinx/doc/media/blendomatic.html)
- [`blendomatic.py`](https://github.com/SFTtech/openage/blob/600a29efc622c575f92668ac98b6e09b2ef1843c/openage/convert/value_object/read/media/blendomatic.py)
