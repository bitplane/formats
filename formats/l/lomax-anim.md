---
id: lomax-anim
name: "ANIM sprites (The Adventures of Lomax)"
also_known_as: []
kinds: ["animation", "game graphics, sprite or bitmap font"]
extensions: []
mime_types: []
platforms: ["PlayStation", "Windows"]
developers: []
first_released: "<=1996"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "developer", "samples", "original software"]
---

# ANIM sprites (The Adventures of Lomax)

The sprites in the level files of the game The Adventures of Lomax. A level file is a row of chunks. One of them, `HEAD`, has ten palettes, and each `ANIM` holds the frames of one animation.

## How to recognise it

A chunk begins with `HEAD` or `ANIM` and its length, 4 bytes with the high byte first.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Mr. Crowbar](https://github.com/moralrecordings/mrcrowbar) (Python) | a toolkit for old game files, reads the chunks |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Mr. Crowbar, [`lomax.py`](https://github.com/moralrecordings/mrcrowbar/blob/e09f767b137d385ac00928f07214b0f11eac72f0/mrcrowbar/lib/games/lomax.py): the only reader found

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

Apart from the length of a chunk, numbers have the low byte first.

**`HEAD`**: 8 bytes not known, ten palettes of 512 bytes, and 112 bytes not known. A colour has 2 bytes: 5 bits each of red, green and blue, with red in the highest place and the top bit unused.

**`ANIM`**:

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | not known |
| 0x04 | 2 | number of frames |
| 0x06 | 1 | number of the palette |
| 0x07 | 1 | top bit: 4 bits for a pixel instead of 8 |
| 0x08 | 4 | not known |
| 0x0C | | the frames, each at a multiple of 4 |

**Frame**: width (2 bytes), height (2), 4 bytes not known, then the pixels, row by row. With 4 bits the lower half of a byte comes first.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/The_Adventures_of_Lomax>
- [`lomax.py`](https://github.com/moralrecordings/mrcrowbar/blob/e09f767b137d385ac00928f07214b0f11eac72f0/mrcrowbar/lib/games/lomax.py)
