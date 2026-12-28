---
id: raven-roff
name: "Raven ROFF (rotation and origin file)"
also_known_as: ["ROFF", "Rotation, Origin File Format", "Ghoul 2 ROFF animation"]
kinds: ["animation"]
extensions: ["rof"]
mime_types: []
platforms: ["Windows", "Classic Mac OS", "macOS", "Xbox", "GameCube"]
developers: ["Raven Software"]
first_released: "<=2002"
date_basis: "sourced limit: the game whose released source reads it"
registry_ids:
  just_solve: "ROFF"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# Raven ROFF (rotation and origin file)

A recorded path for a whole object, such as a ship or a lift, in the games Star Wars Jedi Knight II: Jedi Outcast and Star Wars Jedi Knight: Jedi Academy. Each frame says how far the object moves and turns.

## How to recognise it

The file starts with the four letters `ROFF`. The version, 1 or 2, follows in 4 bytes.

## Versions and variants

| Version | Difference |
|---|---|
| 1 | the number of frames is a floating-point number, and a frame lasts 100 milliseconds |
| 2 | the time for a frame is stored, and frames can carry notes that start sounds or effects |

## What opens it

| Program | What it does |
|---|---|
| OpenJK | the games' engine, continued by the community |
| Blender Jedi Academy Tools | import and export for Blender |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Raven's released game source: [`g_roff.h`](https://github.com/JACoders/OpenJK/blob/e0d2d8ed1901bd274dfff43bfd8ec293e069714b/code/game/g_roff.h) and [`g_roff.cpp`](https://github.com/JACoders/OpenJK/blob/e0d2d8ed1901bd274dfff43bfd8ec293e069714b/code/game/g_roff.cpp)
- Independent Python code: [`JARoffImport.py`](https://github.com/mrwonko/Blender-Jedi-Academy-Tools/blob/2316d7615ebadf6e09c6479433f74b3a555698f0/JARoffImport.py)
- Overview: [ROFF](http://fileformats.archiveteam.org/wiki/ROFF) at Just Solve

## Samples

None recorded yet.

## Original software

- [Jedi Outcast Demo](https://archive.org/details/jk2demo) (Windows, 10 May 2002)
- [Star Wars Jedi Knight II: Jedi Outcast](https://store.steampowered.com/app/6030/) at Steam
- [Star Wars Jedi Knight: Jedi Academy](https://store.steampowered.com/app/6020/) at Steam

## Related formats

- [Ghoul 2 model and animation (GLM, GLA)](../g/ghoul-2-glm-gla.md) – the models and figure animations of the same games

## Technical specification

Numbers have the low byte first. The angles are in degrees, in the order the engine uses: pitch, yaw, roll.

**Version 1:**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | mark `ROFF` |
| 4 | 4 | version, 1 |
| 8 | 4 | number of frames, as a floating-point number |

A frame has 24 bytes: three floating-point numbers for the change of position and three for the change of the angles.

**Version 2:**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | mark `ROFF` |
| 4 | 4 | version, 2 |
| 8 | 4 | number of frames |
| 12 | 4 | time for one frame in milliseconds; the game accepts nothing below 50 |
| 16 | 4 | number of notes |

A frame has 32 bytes:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 12 | change of position |
| 12 | 12 | change of the angles |
| 24 | 4 | number of the first note of this frame |
| 28 | 4 | how many notes belong to it |

After the frames come the notes as text, each ended by a zero byte.

## Open questions and notes

- The Blender tool calls the last 4 bytes of the head and the last 8 bytes of a frame unknown and has seen only -1 and 0 in the latter; the game's source explains them.

## Sources

- Date: <https://en.wikipedia.org/wiki/Star_Wars_Jedi_Knight_II:_Jedi_Outcast>
- [`g_roff.h`](https://github.com/JACoders/OpenJK/blob/e0d2d8ed1901bd274dfff43bfd8ec293e069714b/code/game/g_roff.h)
- [`g_roff.cpp`](https://github.com/JACoders/OpenJK/blob/e0d2d8ed1901bd274dfff43bfd8ec293e069714b/code/game/g_roff.cpp)
- [`JARoffImport.py`](https://github.com/mrwonko/Blender-Jedi-Academy-Tools/blob/2316d7615ebadf6e09c6479433f74b3a555698f0/JARoffImport.py)
- [ROFF](http://fileformats.archiveteam.org/wiki/ROFF)
