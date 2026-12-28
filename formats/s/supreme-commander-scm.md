---
id: supreme-commander-scm
name: "Supreme Commander model and animation (SCM, SCA)"
also_known_as: ["SCM", "SCA"]
kinds: ["3D model or scene", "animation"]
extensions: ["scm", "sca"]
mime_types: []
platforms: ["Windows"]
developers: ["Gas Powered Games"]
first_released: "<=2007"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# Supreme Commander model and animation (SCM, SCA)

Supreme Commander, a strategy game by Gas Powered Games, keeps each unit in an SCM file with mesh and skeleton. The movements are in SCA files. Supreme Commander 2 still uses the format, with a longer header.

## How to recognise it

An SCM file starts with `MODL`, an SCA file with `ANIM`. In both the number 5 follows, stored in 4 bytes with the low byte first. The parts inside are announced by the marks `SKEL`, `VRTX`, `TRIS` and `INFO`, with letters `X` as filling before them.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Blender with an add-on by Sscooby | reads and writes SCM and SCA |
| Game Extractor | shows SCM files of Supreme Commander 2 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Reader and writer of the add-on: [sc_io.py](https://github.com/Sscooby/SCM-SCA-IMPORT-EXPORT-ADDON-FOR-BLENDER/blob/15730da0c50beab875710f345f0e9515ccebd373/sc_io.py), [sc_import.py](https://github.com/Sscooby/SCM-SCA-IMPORT-EXPORT-ADDON-FOR-BLENDER/blob/15730da0c50beab875710f345f0e9515ccebd373/sc_import.py)
- Game Extractor: [Viewer_ZIP_PK_SCM_MODL.java](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_ZIP_PK_SCM_MODL.java)

## Samples

None recorded yet.

## Original software

- [Supreme Commander, test version 1.0.27 for several players](https://archive.org/details/Supreme_Commander_Multiplayer_Beta_27), Windows, October 2006
- [Supreme Commander](https://archive.org/details/Gas_Powered_Games_Supreme_Commander_WinXP_2007_Eng), Windows, 2007, DVD
- [Supreme Commander 2](https://archive.org/details/supreme-commander-2-2010-square-enix-gas-powered-games-dvd), Windows, 2010, DVD

## Related formats

None known.

## Technical specification

Numbers have the low byte first. Positions count from the start of the file.

**SCM header**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `MODL` |
| 4 | 4 | version, 5 |
| 8 | 4 | position of the bones |
| 12 | 4 | number of bones that move corner points |
| 16 | 4 | position of the corner points |
| 20 | 4 | position of extra data for the corner points, 0 if there is none |
| 24 | 4 | number of corner points |
| 28 | 4 | position of the indices |
| 32 | 4 | number of indices |
| 36 | 4 | position of the texts |
| 40 | 4 | length of the texts |
| 44 | 4 | number of all bones |

Each part starts at a multiple of 32 bytes. The space before it is filled with `X`, and the last four bytes before it are the mark of the part: `NAME`, `SKEL`, `VRTX`, `TRIS` or `INFO`.

**Bone** (108 bytes)

| Offset | Size | Meaning |
|---|---|---|
| 0 | 64 | 4×4 matrix that takes a point from the model into the bone, in rest position |
| 64 | 12 | position relative to the parent, 3 floating-point numbers |
| 76 | 16 | rotation relative to the parent as a quaternion in the order w, x, y, z |
| 92 | 4 | position of the name |
| 96 | 4 | index of the parent, −1 for none |
| 100 | 8 | two numbers, 0 |

The matrix is stored row by row and made for row vectors, so the shift stands in the last row.

**Corner point** (68 bytes)

| Offset | Size | Meaning |
|---|---|---|
| 0 | 12 | position |
| 12 | 12 | normal |
| 24 | 12 | tangent |
| 36 | 12 | binormal |
| 48 | 8 | first pair of texture coordinates |
| 56 | 8 | second pair of texture coordinates |
| 64 | 4 | four bone indices of 1 byte; according to the add-on the game uses only the first |

Three indices of 2 bytes make a triangle. The texts end with a zero byte.

**SCA header**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `ANIM` |
| 4 | 4 | version, 5 |
| 8 | 4 | number of frames |
| 12 | 4 | length in seconds, floating point |
| 16 | 4 | number of bones |
| 20 | 4 | position of the names |
| 24 | 4 | position of the links |
| 28 | 4 | position of the data |
| 32 | 4 | bytes per frame |

The names of the bones end with a zero byte. The links give the parent of each bone. The data begin with the position and rotation of the whole model (28 bytes). Each frame then has its time (floating point), a number with flags, and for each bone 3 numbers of position and 4 of rotation in the order w, x, y, z.

## Open questions and notes

- The two readers were written for different games and agree on the header, on the counts and on the size of a corner point. Game Extractor doesn't name the tangent and binormal.
- What the additional header fields of Supreme Commander 2 mean is not known.
- The way the axes point was not checked for this page.

## Sources

- Date: <https://en.wikipedia.org/wiki/"Supreme_Commander_(video_game)">
- [sc_io.py](https://github.com/Sscooby/SCM-SCA-IMPORT-EXPORT-ADDON-FOR-BLENDER/blob/15730da0c50beab875710f345f0e9515ccebd373/sc_io.py)
- [sc_import.py](https://github.com/Sscooby/SCM-SCA-IMPORT-EXPORT-ADDON-FOR-BLENDER/blob/15730da0c50beab875710f345f0e9515ccebd373/sc_import.py)
- [Viewer_ZIP_PK_SCM_MODL.java](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_ZIP_PK_SCM_MODL.java)
