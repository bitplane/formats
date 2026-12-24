---
id: ultimate-stunts-model
name: "Ultimate Stunts model (GLB, GL)"
also_known_as: ["ustunts3dedit", "textures.dat"]
kinds: ["3D model or scene", "texture"]
extensions: ["glb", "gl", "glt", "dat", "track"]
mime_types: []
platforms: []
developers: []
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "developer", "platforms", "samples"]
---

# Ultimate Stunts model (GLB, GL)

Models of cars and pieces of track for Ultimate Stunts, a free racing game in the manner of the old game Stunts. They were first text files with the commands of OpenGL. Version 0.5.3 of the game changed to a binary format. The ending `.glb` has nothing to do with the format glTF.

## How to recognise it

Binary models start with a zero byte and `GLB`. The list of textures for the editor starts with the line `TEDITFILE`, and a track with `TRACKFILE`.

## Versions and variants

| File | Content |
|---|---|
| `.gl` | old model as text |
| `.glt` | the same with lists of points, for editing only |
| `.glb` | binary model, from version 0.5.3 on |
| `textures.dat` | which pictures the editor loads for a model |
| `.track` | a track: textures, tiles and where the tiles lie |

## What opens it

| Program | What it does |
|---|---|
| [Ultimate Stunts](https://www.ultimatestunts.nl/) | the game and its editor |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Ultimate Stunts: file formats](https://www.ultimatestunts.nl/documentation/en/fileformats.htm)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

**Binary model.** The mark, then objects until the end. The order matters for drawing without a depth buffer. All parts are filled up to multiples of 4 bytes. The makers' text gives the order of the bytes only by naming a source file.

| Size | Meaning |
|---|---|
| 4 | kind: 0 is the old geometry, 1 the one from version 0.7.0 on |
| 4 | size of the name |
| - | name, ends with a zero |
| 4 | size of the data |
| - | data |

The data of kind 1 starts with four numbers: size of the animation, size of the material, number of points, number of indices. Then the four parts follow in this order. Kind 0 has no animation.

| Part | Content |
|---|---|
| animation | flags (bit 0: turns), a point on the axis in mm (3 × 4), and the speed (3 × 4), whose length is the speed and whose direction is the axis |
| material | a colour that is mixed with the texture and one for drawing without it (4 bytes each, red, green, blue, opacity), one byte each for the levels of detail, reflection and light, one byte not used, and the name of the texture |
| point, 32 bytes | x, y, z in mm, the normal (range -1 to 1), and the place in the texture (range -128 to 128), each 4 bytes with sign |
| index | 4 bytes, number of a point |

In kind 0 the material has two more bytes for friction, and three that are not used in place of one. If the name of the texture is a number, the track says which picture is meant. A colour with the opacity 0 and blue 255 is in the same way the number in its red value.

**Text model.** One command in each line, without spaces before it.

| Command | Meaning |
|---|---|
| `Quads`, `Triangles`, `Trianglestrip`, `Quadstrip`, `Polygon` | start a surface, up to `End` |
| `Vertex x,y,z` | a corner, in metres, against the clock when seen from outside |
| `Color`, `Normal`, `TexCoord` | for the corners after it |
| `Opacity`, `Reflectance` | 0.0 to 1.0 |
| `Texture n`, `Notex` | use texture n of the track's list for this tile, or none |
| `Lod` | levels in which the parts after it are seen: `1` near to `4` far, `c` for collisions |
| `RotationAnimation` | lets the last surface turn |

A tile reaches from -20 to 20 metres in x and z.

**`textures.dat`.** The line `TEDITFILE`, then `BEGIN`, the number of textures, one line for each, and `END`. A line is the name of a picture file, and after it settings like `scale=2`. The width and height of the pictures must be powers of 2.

## Open questions and notes

- This page rests on the makers' text alone.

## Sources

- Date: no source
- [Ultimate Stunts: file formats](https://www.ultimatestunts.nl/documentation/en/fileformats.htm)
