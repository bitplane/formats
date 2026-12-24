---
id: warzone-2100-pie
name: "Warzone 2100 model (PIE)"
also_known_as: ["PIE"]
kinds: ["3D model or scene", "animation"]
extensions: ["pie"]
mime_types: []
platforms: ["Windows", "PlayStation", "Linux", "macOS"]
developers: ["Pumpkin Studios", "Warzone 2100 Project"]
first_released: "<=1999"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "original software"]
---

# Warzone 2100 model (PIE)

Models of tanks, buildings and scenery in the strategy game Warzone 2100. The files are text. The players who took over the game after its source was released have extended the format several times.

## How to recognise it

The first line is `PIE` and a number from 2 to 4.

## Versions and variants

| Version | Used | Difference |
|---|---|---|
| 2 | until game version 2.3 | texture coordinates are whole numbers from 0 to 256 |
| 3 | from 2.3 on | texture coordinates are fractions from 0 to 1 |
| 4 | since 4.4 | several sets of textures for different landscapes; comments |

## What opens it

| Program | What it does |
|---|---|
| Warzone 2100 | the game; it still reads the old versions |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Warzone 2100: description of PIE](https://github.com/Warzone2100/warzone2100/blob/b0b75bc7b92f7861698192445abd0d5e0ec6be98/doc/PIE.md)
- [Warzone 2100: the reader](https://github.com/Warzone2100/warzone2100/blob/b0b75bc7b92f7861698192445abd0d5e0ec6be98/lib/ivis_opengl/imdload.cpp)

## Samples

None recorded yet.

## Original software

Warzone 2100 is free, and its source is public.

## Related formats

None known.

## Technical specification

One command stands on each line. The order is fixed.

| Line | Meaning |
|---|---|
| `PIE 3` | version |
| `TYPE 200` | flags in hexadecimal |
| `INTERPOLATE 0` | switches off smooth movement between frames |
| `TEXTURE 0 file.png …` | texture. In versions 2 and 3 two numbers for the size follow. In version 4 the first number is the landscape. |
| `TCMASK`, `NORMALMAP`, `SPECULARMAP` | further pictures: team colour, normals, gloss |
| `EVENT 1 file.pie` | another model to be shown in a certain situation |
| `LEVELS 1` | number of parts. Each part begins with `LEVEL` and its number, from 1. |
| `POINTS 8` | points: x, y, z on a line each. Y points up. |
| `NORMALS 4` | normals, three for each triangle on a line |
| `POLYGONS 12` | triangles |
| `CONNECTORS 1` | places where other models are attached: x, y, z. Here Z points up. |
| `ANIMOBJECT 1000 0 30` | movement of the part: time in milliseconds, number of repeats, number of frames |
| `SHADOWPOINTS`, `SHADOWPOLYGONS` | a simpler model for the shadow |

A triangle is a line with flags in hexadecimal, the number of corners (always 3), three point numbers from 0, and three pairs of texture coordinates. The flag 200 means that it has a texture. With the flag 4000 four more numbers stand before the texture coordinates: number of pictures, time for one picture, and width and height of a picture on the texture. It is used for team colours and moving textures.

A line of a movement holds the number of the frame, a position, a rotation and a size. Position and rotation are whole numbers, 1000 times the real value; the rotation is in degrees. Both are written in the order x, z, y. The size consists of three fractions.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Warzone_2100>
- [Warzone 2100: description of PIE](https://github.com/Warzone2100/warzone2100/blob/b0b75bc7b92f7861698192445abd0d5e0ec6be98/doc/PIE.md)
- [Warzone 2100: the reader](https://github.com/Warzone2100/warzone2100/blob/b0b75bc7b92f7861698192445abd0d5e0ec6be98/lib/ivis_opengl/imdload.cpp)
