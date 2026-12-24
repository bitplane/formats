---
id: lugaru-solid
name: "Lugaru model (SOLID)"
also_known_as: ["Lugaru solid"]
kinds: ["3D model or scene"]
extensions: ["solid"]
mime_types: []
platforms: ["Mac OS X", "Windows", "Linux"]
developers: ["Wolfire Games"]
first_released: "<=2005"
date_basis: "sourced limit: the game came out in January 2005"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "original software"]
---

# Lugaru model (SOLID)

The models of the fighting game Lugaru: The Rabbit's Foot: bodies, weapons and things in the landscape. Bones and movements are in other files.

## How to recognise it

There is no mark. The first two numbers, big-endian and 16 bits each, are the numbers of points and triangles. The size of the file has to be 4 + points x 12 + triangles x 36 bytes.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Lugaru | the game |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Lugaru: the code that loads the models](https://github.com/osslugaru/lugaru/blob/6a58b62858d9c3c3630abf00bf43075f65a09d38/Source/Graphic/Models.cpp)
- [Wikipedia: Lugaru](https://en.wikipedia.org/wiki/Lugaru)

## Samples

None recorded yet.

## Original software

- [Lugaru, the free version of the program](https://osslugaru.gitlab.io/)

## Related formats

None known.

## Technical specification

Numbers are big-endian.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | number of points |
| 2 | 2 | number of triangles |
| 4 | 12 each | the points: x, y and z as floats |
|  | 36 each | the triangles |

A triangle is:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 12 | six 16-bit numbers; the first, third and fifth are the corners, counted from 0 |
| 12 | 12 | the horizontal texture position of each corner, 3 floats |
| 24 | 12 | the vertical texture position of each corner, 3 floats |

The game skips the other three 16-bit numbers. Normals aren't stored.

## Open questions and notes

The file doesn't name its texture; that is in the code of the game.

No other reader was searched for.

## Sources

- [Lugaru: the code that loads the models](https://github.com/osslugaru/lugaru/blob/6a58b62858d9c3c3630abf00bf43075f65a09d38/Source/Graphic/Models.cpp)
- [Wikipedia: Lugaru](https://en.wikipedia.org/wiki/Lugaru)
