---
id: assault-wing-font
name: "Assault Wing font"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["fnt"]
mime_types: []
platforms: ["DOS"]
developers: []
first_released: "<=1998"
date_basis: "sourced limit: the readme of version 1.2"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: []
---

# Assault Wing font

Coloured bitmap fonts of Assault Wing, a game for DOS.

## How to recognise it

The file starts with `FNT` and the byte 1A. The ending is `.fnt`, which many other fonts use as well.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Assault Wing (DOS, closed) | the game itself |

## Documentation

No description was found.

- [TrID's definition](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/f/fnt-aw.trid.xml), from 5 files

## Samples

In the game below, in the folder `DATA`.

## Original software

- [Assault Wing 1.2](https://archive.org/details/AssaultWing) (1998) at the Internet Archive
- [Assault Wing](https://www.dosgamesarchive.com/download/assault-wing/) at the DOS Games Archive

Data files of the first copy were opened for this page. The game was not run.

## Related formats

- [Assault Wing sprite](../a/assault-wing-sprite.md): the pictures of the same game

## Technical specification

Worked out from four of the game's fonts, `FONT1` to `FONT4`, which can be read to the last byte with it. Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `FNT`, 1A |
| 4 | 2 | 200h |
| 6 | 2 | 5 |
| 8 | 2 | number of colours, 2, 4 or 8 |
| 10 | 2 | 8, 19, 9 and 15 in the four fonts. That is the width of the widest character |
| 12 | 2 | height |
| 14 | 2 | 1 or 2. Not known |
| 16 | 2 | 1. Not known |
| 18 | 2 | number of characters that the font has |
| 20 | 4 | size of the pixels of all characters |
| 24 | 256 | width of each of the 256 characters; 0 if the font doesn't have it |
| 280 | 3 for each colour | red, green and blue, 0 to 63 |

Then comes a table with one entry of eight bytes for each character that has a width, in the order of the characters:

| Size | Meaning |
|---|---|
| 2 | size of its pixels |
| 2 | number of rows |
| 2 | 0. For the space, which has no pixels, the width |
| 2 | first row. The rows above it are empty |

The pixels follow in the same order. Each row is a chain of pairs: how many pixels to skip, then how many pixels follow, then those pixels, one byte each. A row ends when the width is reached; if a skip reaches it, no second number follows. The pixels have values from 1 up to the number of colours, so 1 is the first colour of the palette.

## Open questions and notes

- The numbers at offsets 4, 6, 14 and 16

## Sources

- Date: [Assault Wing 1.2](https://archive.org/details/AssaultWing), its text `AWING.DOC` of 1 November 1998
- [Assault Wing 1.2](https://archive.org/details/AssaultWing), for the files
- [TrID's definition](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/f/fnt-aw.trid.xml)
