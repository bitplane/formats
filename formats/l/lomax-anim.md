---
id: lomax-anim
name: "ANIM sprites (The Adventures of Lomax)"
also_known_as: []
kinds: ["animation", "game graphics, sprite or bitmap font"]
extensions: []
mime_types: []
platforms: ["PlayStation", "Windows"]
developers: ["Psygnosis"]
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
needs: ["date", "samples"]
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
| [lomax-modern](https://github.com/szymon-sicinski/lomax-modern) (Python) | reads the files of the Windows version and shows sprites |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Mr. Crowbar, [`lomax.py`](https://github.com/moralrecordings/mrcrowbar/blob/e09f767b137d385ac00928f07214b0f11eac72f0/mrcrowbar/lib/games/lomax.py)
- lomax-modern, [file formats](https://github.com/szymon-sicinski/lomax-modern/blob/9f4aa928296fb88928f5884736db3936cdb16058/docs/file-formats.md), chapters 2.3 and 2.6: worked out from the game's program

## Samples

None recorded yet.

## Original software

- [The Adventures of Lomax, demo](https://archive.org/details/ADVLOMAX), Windows, 1997; its file list shows no level files by name
- [The Adventures of Lomax](https://archive.org/details/LOMAX95), Windows
- [The Adventures of Lomax](https://archive.org/details/lomax-psygnosis-1997-pc), Windows, 1997
- [The Adventures of Lomax](https://archive.org/details/Lomax_201802), Windows
- [The Adventures of Lomax](https://archive.org/details/psx_lomax), PlayStation, 1996

None of them was opened for this page.

## Related formats

None known.

## Technical specification

Apart from the length of a chunk, numbers have the low byte first.

**`HEAD`**, 5,240 bytes: width and height of a layer of the level (4 bytes each, high byte first, counted in units of 8 pixels), ten palettes of 512 bytes, 80 bytes from the editor, and 32 bytes whose bits stand for the `ANIM` chunks. A colour has 2 bytes: 5 bits each of red, green and blue, with red in the highest place and the top bit unused.

**`ANIM`**:

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | not known |
| 0x04 | 2 | number of frames |
| 0x06 | 1 | number of the palette |
| 0x07 | 1 | top bit: 4 bits for a pixel instead of 8 |
| 0x08 | 2 | number of the sprite, from 0; other chunks use this number + 1 |
| 0x0A | 2 | not used |
| 0x0C | | the frames, each at a multiple of 4 |

**Frame**: width (2 bytes), height (2), 4 bytes not known, then the pixels, row by row. With 4 bits the lower half of a byte comes first. Colour 0 is clear.

## Open questions and notes

- Both readers agree. lomax-modern was written with AI helpers allowed; its notes say that the layout fits all 566 `ANIM` chunks of the game.
- For an odd width with 4 bits a pixel, lomax-modern gives each row (width ÷ 2, rounded down) bytes, so the last pixel of a row is missing. The other reader doesn't treat this case.

## Sources

- Maker: [Wikipedia: The Adventures of Lomax](https://en.wikipedia.org/wiki/The_Adventures_of_Lomax)
- Date: <https://en.wikipedia.org/wiki/The_Adventures_of_Lomax>
- [`lomax.py`](https://github.com/moralrecordings/mrcrowbar/blob/e09f767b137d385ac00928f07214b0f11eac72f0/mrcrowbar/lib/games/lomax.py)
- [file formats](https://github.com/szymon-sicinski/lomax-modern/blob/9f4aa928296fb88928f5884736db3936cdb16058/docs/file-formats.md)
