---
id: lion-king-mch
name: "The Lion King MCH"
also_known_as: ["MCH"]
kinds: ["raster", "game graphics, sprite or bitmap font", "animation"]
extensions: ["mch"]
mime_types: []
platforms: ["DOS"]
developers: ["Westwood Studios"]
first_released: "<=1994"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "unproven decoder only"
status: researched
needs: ["date", "samples"]
---

# The Lion King MCH

Moving figures from the DOS version of The Lion King (1994). One file holds the pictures of one movement, such as the young lion standing still or a beetle walking. The files are in the game's archive `LIONKING.EPF`.

## How to recognise it

There is no signature. The file starts with a count and a list of 8 bytes for each picture, and the first offset in the list points just behind it.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [LionKing](https://github.com/recone83/LionKing) (a new engine that plays the first levels, made with the help of AI: its commits name Copilot as co-author) | loads and draws all pictures of the files |

The ModdingWiki lists Camoto for this format, but says that it can neither view nor change the files.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ModdingWiki: MCH Format](https://moddingwiki.shikadi.net/wiki/MCH_Format)
- Source: the new engine's [`sprites.c`](https://github.com/recone83/LionKing/blob/3a9c04b8b592e19afa92560f910ffbed3e32ba1e/src/engine/sprites.c)

## Samples

None recorded yet.

## Original software

The Lion King for DOS, published by Virgin Interactive.
- [The game](https://archive.org/details/msdos_Lion_King_The_1994)
- [Demonstration](https://archive.org/details/floppy-lion-king-playable-demo) that can be played. Its list of files shows no `.mch`; they may be in an archive

None of them was opened for this page.

## Related formats

- [Westwood SHP](../w/westwood-shp.md): moving figures from other games by Westwood Studios

## Technical specification

Numbers are little-endian.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | number of pictures |
| 2 | 8 each | for each picture: width (2 bytes), height (2 bytes), offset from the start of the file (4 bytes) |

A picture is a list of runs. What they don't cover is clear.

| Size | Meaning |
|---|---|
| 1 | column where the run starts. FF ends the picture |
| 1 | row |
| 1 | number of pixels |
| that number | pixels, one byte each |

The palette is that of the level. In a `.MAP` file the first 4 bytes are its offset; it has 256 colours, a byte each for red, green and blue, 0 to 63.

## Open questions and notes

- The author of the new engine reports that all 2,597 pictures of the game can be read this way.

## Sources

- Date: <https://en.wikipedia.org/wiki/The_Lion_King_(video_game)>
- [Notes of the new engine](https://github.com/recone83/LionKing/blob/3a9c04b8b592e19afa92560f910ffbed3e32ba1e/docs/tasks/03-resource-decoding-and-sprites.md) (palette, number of pictures)
- [ModdingWiki: MCH Format](https://moddingwiki.shikadi.net/wiki/MCH_Format)
- [`sprites.c`](https://github.com/recone83/LionKing/blob/3a9c04b8b592e19afa92560f910ffbed3e32ba1e/src/engine/sprites.c)
