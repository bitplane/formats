---
id: papyrus-pbf
name: "Grand Prix Legends picture (PBF, MIP)"
also_known_as: ["PIFF", "Papyrus IFF", "PBF"]
kinds: ["raster", "texture"]
extensions: ["pbf", "mip"]
mime_types: []
platforms: ["Windows"]
developers: ["Papyrus"]
first_released: "<=1998"
date_basis: "sourced limit: the README of RacingLegends gives 1998 for the game"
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

# Grand Prix Legends picture (PBF, MIP)

Pictures and textures of the racing game Grand Prix Legends by Papyrus. A `.pbf` file has one picture. A `.mip` file has a texture in several sizes, each half as large as the one before.

## How to recognise it

`PAMB` at the start of a `.pbf` file (`BMAP` backwards). A `.mip` file starts with `PIM` and a space (` MIP` backwards).

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [RacingLegends](https://github.com/belcour/RacingLegends) (Linux, Windows, macOS; source) | shows the game's tracks and cars; its program `gpltool` writes the pictures as PNG |

## Documentation

- [`ARCHITECTURE.md`](https://github.com/belcour/RacingLegends/blob/34fc38b4026ffc8fa8a8f3aa48e7901287f06c72/docs/ARCHITECTURE.md): describes the formats of the game
- [`piff.c`](https://github.com/belcour/RacingLegends/blob/34fc38b4026ffc8fa8a8f3aa48e7901287f06c72/src/assets/piff.c) and [`bitmap.c`](https://github.com/belcour/RacingLegends/blob/34fc38b4026ffc8fa8a8f3aa48e7901287f06c72/src/assets/bitmap.c): source of the reader

## Samples

- [Grand Prix Legends with additions](https://archive.org/details/gpl1998): `GPL.zip` has loose files such as `cars/cars67/brabham/20inlin.mip`. Changed copy: with the add-on GEM+ and more cars; the discs below are unchanged

## Original software

- [Grand Prix Legends](https://archive.org/details/Grand_Prix_Legends_-_French_Version_FR) (Papyrus, 1998, Windows): French disc
- [Grand Prix Legends](https://archive.org/details/gpl_20260920) (Papyrus, 1998, Windows): Italian disc from a magazine

## Related formats

None known.

## Technical specification

From the documents and source of RacingLegends. Numbers are little-endian. The files are made of chunks ("PIFF", for Papyrus IFF):

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | name of the chunk, stored backwards |
| 4 | 4 | version |
| 8 | 4 | length of the data |
| 12 | | data, filled up to a multiple of 4 bytes |

A picture (`BMAP`) has a chunk `BMHD` and a chunk `DATA` with the pixels. `BMHD`:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | kind of pixel |
| 1 | 4 | width |
| 5 | 4 | height |
| 9 | 4 | bytes in a row |

| Kind | Pixels |
|---|---|
| 0 | 4 bits with a palette; the low half is the left pixel |
| 1 | 8 bits with a palette |
| 2 | 4 bits with a palette that has transparency |
| 3 | 16 bits, RGB565 |
| 5 | 16 bits, ARGB4444 |

The palette is in a chunk `CMAP`, 4 bytes for a colour (alpha, red, green, blue as one number). A `.mip` file has a chunk `MPHD`, may have one palette for all sizes, and then has one `BMAP` for each size.

## Open questions and notes

None recorded yet.

## Sources

- [`ARCHITECTURE.md`](https://github.com/belcour/RacingLegends/blob/34fc38b4026ffc8fa8a8f3aa48e7901287f06c72/docs/ARCHITECTURE.md)
- [`piff.c`](https://github.com/belcour/RacingLegends/blob/34fc38b4026ffc8fa8a8f3aa48e7901287f06c72/src/assets/piff.c)
- [`bitmap.c`](https://github.com/belcour/RacingLegends/blob/34fc38b4026ffc8fa8a8f3aa48e7901287f06c72/src/assets/bitmap.c)
