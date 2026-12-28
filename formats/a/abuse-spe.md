---
id: abuse-spe
name: "Abuse SPEC file"
also_known_as: ["SPEC format", "SPE"]
kinds: ["raster", "game graphics, sprite or bitmap font", "document, catalogue or container"]
extensions: ["spe", "lvl"]
mime_types: []
platforms: ["DOS", "Linux"]
developers: ["Crack dot Com"]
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
needs: ["date"]
---

# Abuse SPEC file

The data file of the platform game Abuse. One file holds a list of named entries: pictures, ground pieces, figures, palettes, colour tables, maps, music and ordinary files. The pictures inside aren't packed.

## How to recognise it

The file starts with the letters `SPEC1.0` and a zero byte.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Abuse (open source edition) | the game itself (C++); reads and writes the format |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Abuse, `specs.h`](https://github.com/Xenoveritas/abuse/blob/be3f22ea777e657bf171c68d94da8b481975c9e1/src/imlib/specs.h) and [`specs.cpp`](https://github.com/Xenoveritas/abuse/blob/be3f22ea777e657bf171c68d94da8b481975c9e1/src/imlib/specs.cpp): the directory and the list of kinds
- [`image.cpp`](https://github.com/Xenoveritas/abuse/blob/be3f22ea777e657bf171c68d94da8b481975c9e1/src/imlib/image.cpp), [`palette.cpp`](https://github.com/Xenoveritas/abuse/blob/be3f22ea777e657bf171c68d94da8b481975c9e1/src/imlib/palette.cpp), [`filter.cpp`](https://github.com/Xenoveritas/abuse/blob/be3f22ea777e657bf171c68d94da8b481975c9e1/src/imlib/filter.cpp): pictures, palettes and colour tables
- [`items.cpp`](https://github.com/Xenoveritas/abuse/blob/be3f22ea777e657bf171c68d94da8b481975c9e1/src/items.cpp) and [`points.cpp`](https://github.com/Xenoveritas/abuse/blob/be3f22ea777e657bf171c68d94da8b481975c9e1/src/points.cpp): ground pieces and figures
- [ModdingWiki, "SPEC Format"](https://moddingwiki.shikadi.net/wiki/SPEC_Format): the format from the side of game modding

## Samples

- [Abuse for DOS and Windows](https://archive.org/details/abuse-dos-en-iso-version): `Abuse-0.9.1-win32.zip` has `.spe` files under `addon`, such as `addon/bong/bong.spe` and `addon/pong/levels/pongx01.spe`

## Original software

- [Abuse 2.0f](https://archive.org/details/AbuseV20f), Crack dot Com, 1996, a disc for DOS
- [Abuse 2.00](https://archive.org/details/abuse-v2.00), for DOS
- [Source of Abuse](https://archive.org/details/abuse_pd), released by Crack dot Com
- [Abuse for DOS and Windows](https://archive.org/details/abuse-dos-en-iso-version), with the later Windows version 0.9.1

None of them was opened for this page.

## Related formats

None known.

## Technical specification

Numbers are little-endian.

| Offset | Size | Meaning |
|---:|---:|---|
| 0 | 8 | `SPEC1.0` and a zero byte |
| 8 | 2 | number of entries |

Each entry of the directory:

| Size | Meaning |
|---:|---|
| 1 | kind |
| 1 | length of the name |
| as given | name |
| 1 | flags |
| 4 | length of the data |
| 4 | place of the data from the start of the file |

A comment in `specs.h` describes entries with flag 1 that point to another file by name. The reader next to it ignores this and always takes a length and a place.

| Kind | Content |
|---:|---|
| 1 | colour table |
| 2 | palette |
| 4 | picture |
| 5 | front ground piece |
| 6 | back ground piece |
| 7, 21 | figure, old and new form |
| 8, 9, 13 | points for a morph |
| 10 | objects |
| 11, 12 | sound and music |
| 14, 15 | ordinary file, packed file |
| 16 | vector picture |
| 17 | list of lights |
| 18, 19 | front and back map |
| 20 | data array |
| 22 | particles |
| 23 | names of files to load early |

**Picture.** Width and height (16 bits each), then one byte per pixel, row by row from the top left. Colour 0 is clear where the game draws a sprite.

**Palette.** A 16-bit number of colours, then three bytes for each: red, green, blue.

**Colour table.** A 16-bit size *n*, then *n* × *n* × *n* bytes. It gives the nearest palette colour for a red, green and blue value.

**Ground pieces.** Both kinds start with a picture and a 16-bit number of the next piece of an animation. A front piece goes on with a damage byte and a list of points for its solid outline.

**Figure.** A picture, a byte for the damage it does, and a byte with the column of its middle. Kind 7 then has a list of points that the reader throws away, and kind 21 a byte that says how far the figure moves. Then two lists of points: the outline that can be hit, and the points where it hits.

**List of points.** A byte with the number of points, then a byte for *x* and a byte for *y* of each.

## Open questions and notes

- Maps of the game (`.lvl`) use the same container.
- The layout of the vector picture (kind 16) isn't described in the files read for this page.
- ModdingWiki names Satan Paint, an MS-DOS program, as the game's own picture editor.

## Sources

- [Wikipedia, "Abuse (video game)"](https://en.wikipedia.org/wiki/Abuse_%28video_game%29): maker and release date
- [Abuse, `specs.h`](https://github.com/Xenoveritas/abuse/blob/be3f22ea777e657bf171c68d94da8b481975c9e1/src/imlib/specs.h)
- [`specs.cpp`](https://github.com/Xenoveritas/abuse/blob/be3f22ea777e657bf171c68d94da8b481975c9e1/src/imlib/specs.cpp)
- [`image.cpp`](https://github.com/Xenoveritas/abuse/blob/be3f22ea777e657bf171c68d94da8b481975c9e1/src/imlib/image.cpp)
- [`palette.cpp`](https://github.com/Xenoveritas/abuse/blob/be3f22ea777e657bf171c68d94da8b481975c9e1/src/imlib/palette.cpp)
- [`filter.cpp`](https://github.com/Xenoveritas/abuse/blob/be3f22ea777e657bf171c68d94da8b481975c9e1/src/imlib/filter.cpp)
- [`items.cpp`](https://github.com/Xenoveritas/abuse/blob/be3f22ea777e657bf171c68d94da8b481975c9e1/src/items.cpp)
- [`points.cpp`](https://github.com/Xenoveritas/abuse/blob/be3f22ea777e657bf171c68d94da8b481975c9e1/src/points.cpp)
- [ModdingWiki, "SPEC Format"](https://moddingwiki.shikadi.net/wiki/SPEC_Format)
