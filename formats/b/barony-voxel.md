---
id: barony-voxel
name: "Barony voxel model"
also_known_as: ["SLAB6 VOX"]
kinds: ["3D model or scene"]
extensions: ["vox"]
mime_types: []
platforms: ["Windows", "macOS", "Linux"]
developers: ["Turning Wheel"]
first_released: "<=2015"
date_basis: "sourced limit: the year that the wiki gives for the game Barony"
registry_ids:
  just_solve: "Barony Voxel"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# Barony voxel model

The game Barony builds its figures, objects and furniture from small coloured blocks. A file holds one such block model, with one byte for each cell and a colour table at the end. The game's own messages call it a "slab .vox" file, after SLAB6, the voxel editor by Ken Silverman.

## How to recognise it

There is no identifier. The product of the three sizes at the start, plus 12 bytes for the sizes and 768 for the colour table, gives the length of the file.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Barony | the game itself; its source code is public |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Barony Voxel, at Just Solve the File Format Problem](http://fileformats.archiveteam.org/wiki/Barony_Voxel)
- [files.cpp](https://github.com/TurningWheel/Barony/blob/962a5ce36d10207beef7d8673876e0cebf8e76e4/src/files.cpp) of the game: function `loadVoxel`

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [MagicaVoxel VOX](../m/magicavoxel-vox.md) has the same ending and nothing else in common. The game recognises such files and refuses them.

## Technical specification

All numbers are little-endian.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | size in X |
| 4 | 4 | size in Y |
| 8 | 4 | size in Z |
| 12 | X × Y × Z | cells, one byte each: a number in the colour table, or 255 for an empty cell. Z runs fastest, then Y, then X |
|  | 768 | colour table: 256 times red, green and blue |

The colour values are stored in 6 bits. The game multiplies each by 4 after reading.

## Open questions and notes

- The Just Solve text does not say that the colours have only 6 bits. The game's code does.
- Which way Z points was not established from the sources.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Barony_Voxel>
- [Barony Voxel, at Just Solve the File Format Problem](http://fileformats.archiveteam.org/wiki/Barony_Voxel)
- [files.cpp](https://github.com/TurningWheel/Barony/blob/962a5ce36d10207beef7d8673876e0cebf8e76e4/src/files.cpp)
