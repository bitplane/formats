---
id: amiga-basic-shape
name: "Amiga BASIC shape"
also_known_as: ["Amiga BASIC object"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["shp"]
mime_types: []
platforms: ["Amiga"]
developers: []
first_released: "1985"
date_basis: "sourced: the year of Amiga BASIC 1.0"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["documentation"]
---

# Amiga BASIC shape

A small picture that moves over the screen in Amiga BASIC, the BASIC that came with the Commodore Amiga. It is either a hardware sprite or a "blitter object". An object editor makes the file, and a program gives its content to the BASIC as one string.

## How to recognise it

There is no signature. All numbers have the high byte first. The size follows from the width, height, depth and flags in the first 26 bytes.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| [AmigaFFH](https://github.com/pepijn-devries/AmigaFFH) (a package for R) | reads and writes, and turns other pictures into shapes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [AmigaFFH: AmigaBasicShape.Rd](https://github.com/pepijn-devries/AmigaFFH/blob/22ffbbbf89ccb12f460c60649e47a56bdd7d2ab2/man/AmigaBasicShape.Rd): what the shapes are for and how to read and make them
- [AmigaFFH: basic.r](https://github.com/pepijn-devries/AmigaFFH/blob/22ffbbbf89ccb12f460c60649e47a56bdd7d2ab2/R/basic.r): the reader and the writer

## Samples

- `ball.shp` and `r_logo.shp` in the [examples of AmigaFFH](https://github.com/pepijn-devries/AmigaFFH/tree/22ffbbbf89ccb12f460c60649e47a56bdd7d2ab2/inst)

## Original software

- [Amiga BASIC 1.0](https://archive.org/details/Amiga_BASIC_v1.0_1985_Commodore_Microsoft), Commodore and Microsoft, 1985, Amiga, image of the floppy disk
- [Amiga Extras 1.3 with Amiga BASIC 1.2](https://archive.org/details/amiga_extras1.3_basic1.2), Commodore, 1988, Amiga, image of the floppy disk

## Related formats

- [C.O.L.R. Object Editor](../c/c-o-l-r-object-editor.md): another object editor for the Amiga, with its own format

## Technical specification

| Offset | Size | Content |
|---|---|---|
| 0 | 4 | "colour set"; the object editor seems to ignore it, says AmigaFFH |
| 4 | 4 | "data set"; the same |
| 8 | 4 | depth: number of bit planes |
| 12 | 4 | width in pixels |
| 16 | 4 | height in pixels |
| 20 | 2 | flags |
| 22 | 2 | "plane pick" |
| 24 | 2 | "plane on/off" |

The flags, from the lowest bit: 0 the shape is a sprite, 1 a collision plane is included, 2 a shadow plane is included, 3 save the background, 4 overlay, 5 "save bob"; the other ten are reserved. AmigaFFH doesn't explain the last two header fields. When it makes a shape it sets "plane pick" to 1 for every plane of the picture and "plane on/off" to 0.

The picture follows at offset 26, one whole bit plane after the other. A row is padded to a multiple of 16 pixels, and the first pixel is the highest bit. After the picture come, if their flags are set, the shadow plane and then the collision plane, both of one bit per pixel and the same size as a plane of the picture.

A sprite ends with its three colours, two bytes each, with four bits for red, green and blue. For other shapes the file has no colours: they are those of the screen.

## Open questions and notes

None recorded yet.

## Sources

- Date: [Amiga BASIC 1.0](https://archive.org/details/Amiga_BASIC_v1.0_1985_Commodore_Microsoft)
- [AmigaFFH: AmigaBasicShape.Rd](https://github.com/pepijn-devries/AmigaFFH/blob/22ffbbbf89ccb12f460c60649e47a56bdd7d2ab2/man/AmigaBasicShape.Rd)
- [AmigaFFH: basic.r](https://github.com/pepijn-devries/AmigaFFH/blob/22ffbbbf89ccb12f460c60649e47a56bdd7d2ab2/R/basic.r)
