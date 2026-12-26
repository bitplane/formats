---
id: dagor-engine-font
name: "Dagor Engine font"
also_known_as: ["DFB", "DFz", "Streets of Moscow font"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["bin"]
mime_types: []
platforms: ["Windows"]
developers: ["Gaijin Entertainment"]
first_released: "<=2008"
date_basis: "sourced limit: Streets of Moscow"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "layout of version 2", "samples"]
---

# Dagor Engine font

Bitmap fonts of the Dagor Engine, the game engine of Gaijin Entertainment. The letters are kept in textures, with a table that says where each one is. An early version was used in the racing game Streets of Moscow; the engine is now open source.

## How to recognise it

`DFB` or `DFz` at the start and the version in the fourth byte:

| First bytes | Version |
|---|---|
| `44 46 42 02` | 2, in Streets of Moscow. The bytes at 6 and 7 are 0 |
| `44 46 42 05` | 5 |
| `44 46 42 06` | 6 |
| `44 46 7A 07` | 7, packed |

## Versions and variants

- Version 2 is known from TrID's list only, from 35 files
- Versions 5 to 7 are read by the published engine. It doesn't read version 2

## What opens it

| Program | What it does |
|---|---|
| Dagor Engine (open) | reads versions 5 to 7 |

## Documentation

- [`font.cpp`](https://github.com/GaijinEntertainment/DagorEngine/blob/9639942de5a8e5b01d91977f60ed82cda22d5f41/prog/engine/guiBase/font.cpp) and [`font.h`](https://github.com/GaijinEntertainment/DagorEngine/blob/9639942de5a8e5b01d91977f60ed82cda22d5f41/prog/engine/guiBase/font.h) of the Dagor Engine: the reader
- [TrID's definition](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/b/bin-som-font.trid.xml) of version 2

## Samples

- None was fetched. The disc of [Streets of Moscow](https://archive.org/details/streets_of_moscow_2008) should have version 2

## Original software

- [Streets of Moscow](https://archive.org/details/streets_of_moscow_2008) (2008), disc image at the Internet Archive, with the handbook as a PDF file
- [Dagor Engine](https://github.com/GaijinEntertainment/DagorEngine), the source

The disc image was not unpacked for this page.

## Related formats

- [DDSx (Dagor Engine)](../d/dagor-ddsx.md): the form of the textures in versions 5 to 7

## Technical specification

This describes versions 5 to 7, as `font.cpp` reads them. Numbers have the low byte first.

1. The version tag, 4 bytes
2. i32: number of fonts in the file
3. Version 7 only, i32: number of groups for letters that are made while the game runs
4. For each font its data, with their size as an i32 in front. In version 7 the data are packed with LZMA
5. A block with the textures. Each has a block of its own and is a [DDSx](../d/dagor-ddsx.md) picture
6. Version 6, and version 7 if it has groups: a block with the groups. Each has the name of a font as text, its height in pixels (i16) and two bytes for flags and scale

The data of a font are a picture of the engine's own structures in memory. Each letter has:

| Type | Meaning |
|---|---|
| 4 × f32 | place in the texture: left, top, right, bottom, from 0 to 1 |
| 4 × i8 | place of the letter on the screen, around the pen |
| i16 | how far the pen moves |
| u8 | number of the texture |
| 7 bits | number of the group |
| 1 bit | whether the letter has kerning |

Besides these there are the height, the distances above and below the line, a table for the first 256 characters, a table for the rest of Unicode and tables for kerning.

The files are named after the height of the screen in pixels, for example `<name>.1080.bin`, or only `<name>.bin`.

## Open questions and notes

- The layout of version 2
- TrID also has a definition for [levels of Streets of Moscow](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/b/bin-som-lev.trid.xml), which begin with `DBLD2112`

## Sources

- Date: [Streets of Moscow](https://archive.org/details/streets_of_moscow_2008)
- [`font.cpp`](https://github.com/GaijinEntertainment/DagorEngine/blob/9639942de5a8e5b01d91977f60ed82cda22d5f41/prog/engine/guiBase/font.cpp)
- [`font.h`](https://github.com/GaijinEntertainment/DagorEngine/blob/9639942de5a8e5b01d91977f60ed82cda22d5f41/prog/engine/guiBase/font.h)
- [TrID's definition](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/b/bin-som-font.trid.xml)
