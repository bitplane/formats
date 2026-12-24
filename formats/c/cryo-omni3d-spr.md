---
id: cryo-omni3d-spr
name: "Cryo Omni3D sprites (SPR)"
also_known_as: ["SPRI"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["spr"]
mime_types: []
platforms: ["DOS", "Windows"]
developers: ["Cryo Interactive"]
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
needs: ["samples"]
---

# Cryo Omni3D sprites (SPR)

Sets of sprites, among them the mouse pointers, from games made with Cryo's Omni3D engine such as Versailles 1685 (1996).

## How to recognise it

Starts with the letters `SPRI`, which also start every other sprite in the file.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [ScummVM](https://www.scummvm.org/) | plays Versailles 1685 from its original files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- ScummVM: [`sprites.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/cryomni3d/sprites.cpp)
- One search for another description found none.

## Samples

None recorded yet.

## Original software

Versailles 1685 (DOS, Windows, Macintosh and PlayStation, 1996).

## Related formats

- [Cryo HLZ](../c/cryo-hlz.md): the full pictures of the same engine

## Technical specification

The file is a row of sprites without a count. All numbers are big-endian.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `SPRI` |
| 4 | 8 | two 32-bit numbers, not used by ScummVM |
| 12 | 2 | width |
| 14 | 2 | height |
| 16 | 4 | x of the hot spot |
| 20 | 4 | y of the hot spot |
| 24 | width × height | pixels, one byte each, not packed |

The palette isn't in the file. The game takes it from the picture behind the sprites.

## Open questions and notes

None recorded yet.

## Sources

- <https://wiki.scummvm.org/index.php/Versailles_1685>
- [`sprites.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/cryomni3d/sprites.cpp)
