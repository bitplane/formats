---
id: dangerous-dave-egapics
name: "Dangerous Dave in Copyright Infringement graphics (EGAPICS.DD2)"
also_known_as: ["DDiCI graphics"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["dd2"]
mime_types: []
platforms: ["DOS"]
developers: ["id Software"]
first_released: "<=1990"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: researched
needs: ["date", "versions", "reverse engineering"]
---

# Dangerous Dave in Copyright Infringement graphics (EGAPICS.DD2)

One file with every picture of the unfinished game Dangerous Dave in Copyright Infringement: font, map tiles, plain pictures and sprites, in 16 colours. The game was a test that led to Commander Keen. It was never sold; its author John Romero put it on his site years later.

## How to recognise it

There is no signature. The file is called `EGAPICS.DD2`. The first two bytes aren't used, and all the numbers after them can be checked against the size of the file.

## Versions and variants

None recorded.

## What opens it

Neither the ModdingWiki page nor a search named a program that reads this file. KeenGraph and the other tools for Commander Keen read the later format, where this header sits in a file or program of its own.

## Documentation

- [ModdingWiki: DDiCI Graphics format](https://moddingwiki.shikadi.net/wiki/DDiCI_Graphics_format). One web search found no second description

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [id Software graphics file (EGAGRAPH)](../e/egagraph.md): how id Software stored its 16-colour graphics one step later
- [Dangerous Dave 2 graphics (INTRO.DD2, TILES.DD2)](../d/dangerous-dave-2-graphics.md): the files of the next Dave game

## Technical specification

Numbers have their low byte first. All positions are divided by 16; multiply them to get a place in the file.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | not used |
| 2 | 4 | start of the font |
| 6 | 4 | start of the tiles |
| 10 | 4 | start of the plain pictures |
| 14 | 4 | start of the sprites |
| 18 | 4 | start of the table of plain pictures |
| 22 | 4 | start of the table of sprites |
| 26 | 4 | start of the blue plane |
| 30 | 4 | start of the green plane |
| 34 | 4 | start of the red plane |
| 38 | 2 or 4 | start of the intensity plane |
| then | 2 each | numbers of font characters, tiles, plain pictures and sprites |

The wiki gives the intensity plane 2 bytes, while the other three have 4. This may be a slip.

The first six positions, except those of the two tables, count from the start of a plane.

**Table of plain pictures:** width divided by 8 (2 bytes), height (2), position in the plane (4), name (8 letters).

**Table of sprites:** width divided by 8 (2), height (2), position in the plane (4), position of the mask (4), the four edges of the box used for hits: left, top, right, bottom (2 each), name (12 letters).

**Pixels.** The four planes follow one another, and each plane has a part of every picture. Left pixels are in high bits. A pixel's four bits choose a standard EGA colour. Font characters are 8x8 and tiles are 16x16; neither has an entry in a table.

After the bits of a sprite comes its mask, width x height bytes later. The mask is there in all four planes, and all four copies are the same. Every sprite is stored four times, each time 2 pixels further to the right, so that the game can move it smoothly.

## Open questions and notes

- The size of the intensity plane's number should be checked with a real file.

## Sources

- [Wikipedia: Dangerous Dave](https://en.wikipedia.org/wiki/Dangerous_Dave) (year)
- [ModdingWiki: DDiCI Graphics format](https://moddingwiki.shikadi.net/wiki/DDiCI_Graphics_format)
