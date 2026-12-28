---
id: hi-octane-texture-atlas
name: "Hi-Octane texture atlas"
also_known_as: []
kinds: ["raster", "game graphics, sprite or bitmap font", "texture"]
extensions: ["dat", "tab"]
mime_types: []
platforms: ["DOS"]
developers: ["Bullfrog Productions"]
first_released: "<=1995"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: researched
needs: ["date", "software that opens it"]
---

# Hi-Octane texture atlas

A sheet of many small pictures for Bullfrog's racing game Hi-Octane, with a second file that says where each one is.

## How to recognise it

There is no signature. The files are pairs such as `tex0-0.dat` and `tex0-0.tab`. The size of the `.dat` file is a multiple of 256, and that of the `.tab` file a multiple of 6. In a later version of the game some files are packed and start with `RNC`.

## Versions and variants

None recorded.

## What opens it

The ModdingWiki names no program for these files. The Hi-Octane Tools on GitHub work with the game's levels, and their source doesn't mention the `tex0` files.

## Documentation

- [ModdingWiki: Hi-Octane Texture Atlas](https://moddingwiki.shikadi.net/wiki/Hi-Octane_Texture_Atlas) and [Hi Octane](https://moddingwiki.shikadi.net/wiki/Hi_Octane), with a list of the game's files

## Samples

- [Demo of the game](https://archive.org/details/HiOctane_1020): `TEX0-0.DAT`, `TEX0-0.TAB`, `TEX0-1.DAT` and `TEX0-1.TAB` in the folder `HIOCTANE/OBJECTS/DATA` of `hioctane.zip`. The colours are in `HIOCTANE/DATA/PALET0-0.DAT`
- [The full game](https://archive.org/details/Hi-Octane_1995_Electronic_Arts_) has the same folders

Only the lists of files were read.

## Original software

- [Hi-Octane](https://archive.org/details/Hi-Octane_1995_Electronic_Arts_) for DOS, with files of June 1995
- [Demo](https://archive.org/details/HiOctane_1020)

## Related formats

- [Bullfrog sprites (.dat and .tab)](../b/bullfrog-tab-sprites.md): the other `.dat` and `.tab` pairs, with another table

## Technical specification

**`.dat` file:** plain pixels, one byte each, in rows of 256. `tex0-0` has 768 rows and `tex0-1` has 88.

**`.tab` file:** 6 bytes for each picture.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | left edge |
| 1 | 2 | top edge, low byte first |
| 3 | 1 | not used |
| 4 | 1 | width |
| 5 | 1 | height |

The colours come from `palet0-0.dat`: 256 colours of red, green and blue, 0 to 63 each.

## Open questions and notes

- In the demo `TEX0-0.DAT` has 201,216 bytes, which makes 786 rows, not 768. The size of `TEX0-1.DAT` fits the 88 rows

## Sources

- [Wikipedia: Hi-Octane](https://en.wikipedia.org/wiki/Hi-Octane) (1995)
- [ModdingWiki: Hi-Octane Texture Atlas](https://moddingwiki.shikadi.net/wiki/Hi-Octane_Texture_Atlas)
- [Hi Octane](https://moddingwiki.shikadi.net/wiki/Hi_Octane)
