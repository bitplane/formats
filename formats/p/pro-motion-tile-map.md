---
id: pro-motion-tile-map
name: "Pro Motion tile map"
also_known_as: ["STM", "STMP"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["stm", "txm", "map"]
mime_types: []
platforms: ["Windows"]
developers: ["Cosmigo"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "samples", "second reader"]
---

# Pro Motion tile map

Tile maps that Pro Motion, a program for drawing pixel art, writes for use in games. A map says which small picture, or tile, stands at each place. The tiles themselves are stored in another file. There are three forms.

## How to recognise it

The simple form begins with `STMP`. The other two have no signature. `.stm` is also a well-known ending for music files.

## Versions and variants

| Ending | Form |
|---|---|
| `.stm` | Simple tile map |
| `.txm` | The numbers as text |
| `.map` | For the Game Boy Advance |

## What opens it

| Program | What it does |
|---|---|
| Pro Motion | Writes all three |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Technical Information](https://www.cosmigo.com/promotion/docs/onlinehelp/technicalInfos.htm) in the documentation of Pro Motion

## Samples

None recorded yet.

## Original software

- [Pro Motion 4.0.1](https://archive.org/details/pm401ed_zip) (1999) for Windows
- [Pro Motion 4.2](https://archive.org/details/pm42fd_zip) (June 2000), demo version for Windows
- [Pro Motion today](https://www.cosmigo.com/pixel_animation_software/downloads), the maker's page, with a free edition

The technical part of the [manual of version 4](https://archive.org/details/ETC3209) (1998) doesn't name this format.

## Related formats

- [Pro Motion project](../p/pro-motion-project.md)
- [Pro Motion Game Boy CEL](../p/pro-motion-game-boy-cel.md)

## Technical specification

Numbers have the low byte first.

**Simple tile map**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `STMP` |
| 4 | 2 | Tiles in a row |
| 6 | 2 | Rows |
| 8 | 4 each | One entry for each place in the map |

An entry has a two-byte tile number, one byte for left and right swapped and one byte for upside down. 0 means not swapped.

**Text**

The tile numbers with commas between them, one line for each row. Swapped tiles can't be written.

**Game Boy Advance**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | Tiles in a row |
| 4 | 4 | Rows |
| 8 | 2 each | One entry for each place in the map |

| Bits of an entry | Meaning |
|---|---|
| 0–9 | Tile number |
| 10 | Left and right swapped |
| 11 | Upside down |
| 12–15 | Not used |

## Open questions and notes

- The page doesn't say whether tile numbers count from 0 or 1. The byte order is stated for the sprite format on the same page, and is taken here for the maps too.
- A file `.tlc` can go with a map. It has one two-byte code for each tile, free for the game to use.

## Sources

- Date: no source
- [Technical Information](https://www.cosmigo.com/promotion/docs/onlinehelp/technicalInfos.htm)
