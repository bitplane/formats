---
id: swords-of-glass-shapes
name: "Swords of Glass shapes"
also_known_as: ["SHAPES.DAT", "Swords of Glass graphic"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["dat"]
mime_types: []
platforms: ["DOS"]
developers: ["Keypunch Software"]
first_released: "<=1986"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: researched
needs: ["date"]
---

# Swords of Glass shapes

The things and monsters in the dungeons of Swords of Glass, a DOS game from 1986. They have the four colours of the CGA card. Five files hold them, in two layouts: large shapes made of small blocks, and simple pictures.

## How to recognise it

No signature. The files are known by their names: `SHAPES.DAT`, `CSHAPES.DAT`, `SHAPES1.DAT`, `CSHAPES1.DAT` and `DOORS.DAT`. In all of them the records have the same length, and a picture starts with the 2-byte number 2.

## Versions and variants

| File | Content |
|---|---|
| `SHAPES.DAT` | 48 shapes made of blocks |
| `CSHAPES.DAT` | 9 shapes made of blocks |
| `SHAPES1.DAT`, `CSHAPES1.DAT` | pictures, 468 bytes for each |
| `DOORS.DAT` | 71 pictures, 78 bytes for each |

## What opens it

ModdingWiki names a Windows program, Swords of Glass Utilities, for looking at the pictures. No open tool was found; the wiki has the source of a viewer in FreeBASIC.

## Documentation

- [ModdingWiki: Swords of Glass graphic format](https://moddingwiki.shikadi.net/wiki/Swords_of_Glass_graphic_format)

## Samples

- `SHAPES.DAT`, `SHAPES1.DAT`, `CSHAPES.DAT` and `CSHAPES1.DAT` in the archive of [the game](https://archive.org/details/msdos_Swords_of_Glass_1986)

## Original software

Swords of Glass, published by Keypunch Software.
- [The game](https://archive.org/details/msdos_Swords_of_Glass_1986)

It was not opened for this page.

## Related formats

None known.

## Technical specification

Numbers are little-endian. A picture:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | always 2; the game doesn't use it. Maybe the bits for a pixel |
| 2 | 2 | width |
| 4 | 2 | height |
| 6 | | the pixels |

A pixel has 2 bits, and the left one is in the highest bits. Each row is filled to a full byte. The rows go from bottom to top. If a record is longer than its picture, the rest is left-over memory, in places with pieces of the game's source.

**Shapes made of blocks.** A record has 60 bytes that say which blocks are used, 1 for drawn and 0 for clear. Then 60 pictures of 5 × 5 pixels follow, 26 bytes for each. The blocks fill a grid of 6 across and 10 down, one column after the other, each from top to bottom. The full shape is 30 × 50 pixels.

The colours of the numbers 0 to 3 are black, green, red and brown, the other palette of the CGA card (number 0).

## Open questions and notes

- One search found no other description of the pictures.

## Sources

- Date: <https://www.waynesthisandthat.com/swordsofglass.html>
- [ModdingWiki: Swords of Glass graphic format](https://moddingwiki.shikadi.net/wiki/Swords_of_Glass_graphic_format)
