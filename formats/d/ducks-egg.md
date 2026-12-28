---
id: ducks-egg
name: "EGG picture package (Ducks)"
also_known_as: []
kinds: ["document, catalogue or container", "game graphics, sprite or bitmap font"]
extensions: ["egg"]
mime_types: []
platforms: ["DOS"]
developers: ["Hungry Software"]
first_released: "<=2000"
date_basis: "sourced limit: version 1.2 of the game, by the reader's notes"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date"]
---

# EGG picture package (Ducks)

The package of the DOS game Ducks. It holds the pictures, levels, sounds and texts of the game. The pictures have up to 256 colours but are stored with 4 bits for a pixel, in pieces that each pick 16 colours.

## How to recognise it

There is no signature. The file begins with the number of entries.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Ducks](https://github.com/borancar/Ducks) | a rebuilt version of the game, loads the pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [`egg.c`](https://github.com/borancar/Ducks/blob/1ce37191ea3abbc503097b05940e98986b00babf/egg.c): the reader, with a description at the top. By its change log, the program was written with the help of an AI from the code of the game. There is no second reader

## Samples

- [Ducks](https://archive.org/details/msdos_Ducks_1998): `ducks/Eggs/Main.egg` (not opened)

## Original software

- [Ducks](https://archive.org/details/msdos_Ducks_1998), Hungry Software, 1998, for DOS, shareware at first and free later

## Related formats

None known.

## Technical specification

**Package**: number of entries (2 bytes, high byte first), then 7 bytes for each:

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 1 | kind, a letter. `M` is a full screen |
| 0x01 | 1 | 0 |
| 0x02 | 1 | number |
| 0x03 | 4 | place, low byte first, counted from the end of this list |

**Picture**: width and height (2 bytes each, high byte first), number of colours (1 byte), the colours (red, green and blue from 0 to 63), then pieces.

**Piece**: 16 bytes with colours, the number of pixels in the piece (2 bytes, high byte first), and 4 bits for each pixel, the lower half of a byte first. The 4 bits pick one of the 16 colours. If the number of pixels is odd, the last half byte isn't used.

## Open questions and notes

- This page rests on one reader, which was written with the help of an AI. Nothing else confirms it: a code search on GitHub in December 2026 for the name `DUCKS.EGG` found nothing.

## Sources

- [`egg.c`](https://github.com/borancar/Ducks/blob/1ce37191ea3abbc503097b05940e98986b00babf/egg.c)
