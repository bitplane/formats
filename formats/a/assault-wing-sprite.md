---
id: assault-wing-sprite
name: "Assault Wing sprite"
also_known_as: ["1RPS"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["spr"]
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
needs: ["reverse engineering"]
---

# Assault Wing sprite

Pictures and short animations of Assault Wing, a game for DOS in which two to four players fly small ships and shoot at each other.

## How to recognise it

The file starts with `1RPS` and the bytes 01 00. The ending is `.spr`, which many other formats use as well.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Assault Wing (DOS, closed) | the game itself |

## Documentation

No description was found.

- [TrID's definition](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/s/spr-aw.trid.xml), from 84 files

## Samples

In the game below, in the folder `DATA`.

## Original software

- [Assault Wing 1.2](https://archive.org/details/AssaultWing) (1998) at the Internet Archive
- [Assault Wing](https://www.dosgamesarchive.com/download/assault-wing/) at the DOS Games Archive

Data files of the first copy were opened for this page. The game was not run.

## Related formats

- [Assault Wing font](../a/assault-wing-font.md): the fonts of the same game

## Technical specification

Worked out from 14 of the game's files and checked on them with a script. Numbers have the low byte first.

The header has 64 bytes:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `1RPS` |
| 4 | 2 | 1, probably a version |
| 6 | 4 | size of all pictures together, with their headers |
| 10 | 2 | 1 in `ACIDBLOB`, `BONUS`, `BONUS2` and `BUBBLE`, 0 in the ten others. Not known |
| 12 | 2 | 0 |
| 14 | 2 | number of colours in the list at the end |
| 16 | 2 | number of pictures |
| 18 | 2 | number of entries in the order of showing |
| 20 | 4 | offset of the end of the pictures |
| 24 | 40 | leftovers from memory |

Then the pictures. Each has a header of 24 bytes:

| Size | Meaning |
|---|---|
| 4 | height |
| 4 | width |
| 4 | x, with sign |
| 4 | y, with sign |
| 4 | type of storage |
| 4 | size of the pixels that follow |

| Type | Pixels |
|---|---|
| 0 and 2 | one byte for each pixel, row by row, not compressed |
| 1 | shorter than the picture, so packed in some way. Only `AIRLOCK` has it |
| 3 | none; an empty picture |

After the pictures come the order of showing, with two bytes for each entry and the number of a picture in it, counted from 0, and then the colours. Each colour has four bytes: its number in the palette, then red, green and blue from 0 to 63. The file ends there.

The list of colours has just the numbers that the pictures use, without 0. That is so in 13 of the 14 files; `AIRLOCK` could not be tested. So 0 is probably the see-through colour.

## Open questions and notes

- How type 1 is packed
- What differs between types 0 and 2
- The meaning of the number at offset 10

## Sources

- Date: [Assault Wing 1.2](https://archive.org/details/AssaultWing), its text `AWING.DOC` of 1 November 1998
- [Assault Wing 1.2](https://archive.org/details/AssaultWing), for the files
- [TrID's definition](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/s/spr-aw.trid.xml)
